"""Read manuscripts locally. Preserve the original archive on Word export."""
import base64
import difflib
import html
import io
import re
import zipfile
from pathlib import Path
from xml.dom import minidom as dom

MAIN = "word/document.xml"
W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
MAX_BYTES = 60 * 1024**2
MAX_XML = 24 * 1024**2


def xml(raw):
    if len(raw) > MAX_XML or b"<!DOCTYPE" in raw.replace(b"\0", b"").upper():
        raise ValueError("文档结构过大或包含不支持的 XML 声明。")
    return dom.parseString(raw)


def tags(node, name):
    return list(node.getElementsByTagNameNS("*", name))


def text(t):
    return "".join(x.data for x in t.childNodes if x.nodeType in (3, 4))


def plain(p):
    return "".join(text(x) for x in tags(p, "t") if x.namespaceURI == W)


def split(s):
    # Preserve punctuation and whitespace for exact reconstruction.
    cuts = [0]
    for m in re.finditer(r'[。！？!?]+[”’」）"]*\s*|[.][”’")\]]*(?:\s+|$)', s):
        before = s[:m.start()]
        if m[0][0] == "." and re.search(
            r"(?i)\b(?:figs?|refs?|eqs?|tab|no|dr|prof|et al|e\.g|i\.e|vs|approx|vol|st|mr|mrs|[a-z])$", before
        ):
            continue
        if m.end() < len(s):
            cuts.append(m.end())
    cuts.append(len(s))
    return [s[a:b] for a,b in zip(cuts, cuts[1:]) if a < b]


def kind(s, style=""):
    if re.match(r"(?i)^(?:fig(?:ure)?\.?|table|图|表)\s*[Ss]?\d+(?:[.：:、\s]|$)", s):
        return "caption"
    if re.search(r"(?i)heading|标题|^title$|^标题\d", style) or (
        len(s)<110 and re.match(r"(?i)^(?:\d+(?:\.\d+)*[.、]?\s+.{1,85}|(?:abstract|background|key ?words|introduction|materials and methods|methods|results(?: and discussion)?|discussion|conclusions?|references|acknowledg[e]?ments?|摘要|引言|方法|结果|讨论|结论|参考文献))[:：]?$", s)):
        return "heading"
    return "text"


def block(s, idx, page=None, style="", locked=False, **extra):
    k = kind(s.strip(), style)
    return dict(id=str(idx), kind=k, original=s, parts=split(s) if k=="text" and not locked else [s],
                page=page, locked=locked, **extra)


def archive(data):
    z = zipfile.ZipFile(io.BytesIO(data))
    if len(z.infolist())>6000 or sum(f.file_size for f in z.infolist())>250*1024**2:
        raise ValueError("文件解压后过大，请分章导入。")
    if MAIN not in z.namelist():
        raise ValueError("文档缺少 Word 主体。")
    return z


def protected(n):
    return any(tags(n,k) for k in (
        "drawing","object","oMath","oMathPara","pict","fldChar","fldSimple","instrText",
        "footnoteReference","endnoteReference","ins","del","hyperlink","sdt","tab","br","sym"
    ))


def article_nodes(body):
    """Unwrap journal page-layout tables, but keep embedded data tables intact."""
    for node in body.childNodes:
        if node.nodeType!=1 or node.localName=="sectPr":
            continue
        if node.localName=="tbl":
            rows=[x for x in node.childNodes if x.localName=="tr"]
            cells=[x for row in rows for x in row.childNodes if x.localName=="tc"]
            def substantial(cell):
                ps=[x for x in cell.childNodes if x.localName=="p"]
                return len(ps)>=10 and sum(len(plain(p))>80 for p in ps)>=5
            if len(rows)<=8 and any(substantial(c) for c in cells):
                for cell in cells:
                    yield from article_nodes(cell)
                continue
        yield node



def wordcells(table):
    """Only expose cells whose Word content can safely be replaced."""
    return [tc for tr in tags(table,"tr") for tc in tr.childNodes if tc.localName=="tc"]


def simplecell(tc):
    ps=tags(tc,"p")
    return len(ps)==1 and not protected(ps[0]) and bool(plain(ps[0]))


def mathparts(node):
    return [x for x in tags(node,"t") if x.namespaceURI=="http://schemas.openxmlformats.org/officeDocument/2006/math"]


def apply_object(tree,n,op,z,images):
    if op.get("removed"):
        if n.localName not in ("tbl","p") or tags(n,"sectPr"):
            raise ValueError("该对象不能单独移除。")
        if n.localName=="p" and not (tags(n,"drawing") or mathparts(n) or (op.get("caption") and kind(plain(n).strip())=="caption")):
            raise ValueError("仅支持移除图表与公式。")
        parent=n.parentNode
        if parent.localName=="tc" and n.localName=="p" and not any(c.localName=="p" and c is not n for c in parent.childNodes):
            parent.appendChild(tree.createElementNS(W,"w:p"))
        parent.removeChild(n)
        return
    if "cells" in op:
        cells=wordcells(n)
        if n.localName!="tbl" or len(cells)!=len(op["cells"]):
            raise ValueError("数据表结构已变更。")
        for tc,desired in zip(cells,op["cells"]):
            if desired==plain(tc):
                continue
            if not simplecell(tc):
                raise ValueError("表格中的特殊单元格须在 Word 中编辑。")
            replace_runs(tags(tc,"p")[0],desired)
    if "math" in op:
        parts=mathparts(n)
        if len(parts)!=len(op["math"]):
            raise ValueError("公式结构已变更。")
        for t,desired in zip(parts,op["math"]):
            if text(t)==desired:
                continue
            for child in list(t.childNodes):
                t.removeChild(child)
            t.appendChild(tree.createTextNode(desired))
    if "pictures" in op:
        rel=xml(z.read("word/_rels/document.xml.rels"))
        paths={x.getAttribute("Id"):"word/"+x.getAttribute("Target") for x in tags(rel,"Relationship") if x.getAttribute("TargetMode")!="External"}
        def imgpath(pic):
            return paths.get(next((v.value for v in pic.attributes.values() if v.localName=="embed"),""),"")
        pics=tags(n,"blip")
        for key,obj in op["pictures"].items():
            b=pics[int(key)]
            path=imgpath(b)
            if sum(imgpath(pic)==path for pic in tags(tree,"blip"))!=1:
                raise ValueError("同一图片资源被多处共用，请在 Word 内替换，以免波及其他位置。")
            img=base64.b64decode(obj["src"].split(",",1)[1],validate=True)
            if not ((path.lower().endswith(".png") and img.startswith(b"\x89PNG\r\n\x1a\n")) or (path.lower().endswith((".jpeg",".jpg")) and img.startswith(b"\xff\xd8"))):
                raise ValueError("替换图片需与原件格式相同。")
            container=b
            while container and container.localName!="drawing":
                container=container.parentNode
            if container and len(tags(container,"blip"))==1:
                for size in tags(container,"extent")+tags(container,"ext"):
                    if size.getAttribute("cx") and size.getAttribute("cy"):
                        width=int(size.getAttribute("cx"))
                        height=int(size.getAttribute("cy"))
                        sc=min(width/max(1,int(obj["w"])),height/max(1,int(obj["h"])))
                        size.setAttribute("cx",str(max(1,round(sc*int(obj["w"])))))
                        size.setAttribute("cy",str(max(1,round(sc*int(obj["h"])))))
            images[path]=img


def docx(data, reference=False):
    with archive(data) as z:
        tree=xml(z.read(MAIN))
        body=tags(tree,"body")[0]
        rel="word/_rels/document.xml.rels"
        paths={r.getAttribute("Id"):"word/"+r.getAttribute("Target")
               for r in tags(xml(z.read(rel)),"Relationship") if r.getAttribute("TargetMode")!="External"} if rel in z.namelist() else {}
        out=[]
        budget=40*1024**2
        for i,n in enumerate(article_nodes(body)):
            if n.nodeType!=1 or n.localName=="sectPr":
                continue
            if n.localName=="tbl":
                if reference:
                    continue
                rows=[]
                for tr in tags(n,"tr"):
                    cells=[]
                    for tc in tr.childNodes:
                        if tc.localName=="tc":
                            sp=tags(tc,"gridSpan")
                            cells.append([plain(tc),min(64,int(sp[0].getAttributeNS(W,"val") or "1")) if sp else 1,simplecell(tc)])
                    if cells:
                        rows.append(cells)
                out.append(dict(id=str(i),kind="table",locked=True,rows=rows,parts=[],original=""))
                continue
            s=plain(n)
            styles=tags(n,"pStyle")
            style=styles[0].getAttributeNS(W,"val") if styles else ""
            locked=n.localName!="p" or protected(n)
            media=[]
            original_slots=[]
            if not reference:
                for pos,b in enumerate(tags(n,"blip")):
                    rid=next((v.value for v in b.attributes.values() if v.localName=="embed"),"")
                    path=paths.get(rid,"")
                    if path in z.namelist() and path.lower().endswith((".png",".jpg",".jpeg",".gif",".webp")) and z.getinfo(path).file_size<=budget:
                        original_slots.append(pos)
                        raw=z.read(path)
                        budget-=len(raw)
                        mime=path.rsplit(".",1)[1].lower().replace("jpg","jpeg")
                        media.append("data:image/"+mime+";base64,"+base64.b64encode(raw).decode())
            if not s.strip() and not locked:
                continue
            if not s.strip() and (reference or not (media or any(tags(n,k) for k in ("drawing","pict","object","oMath","sdt")))):
                continue
            eq="".join(text(x) for x in tags(n,"t") if x.namespaceURI!=W)
            out.append(block(s,i,style=style,locked=locked,images=media,slots=original_slots,equation=eq,formula=[text(v) for v in mathparts(n)]))
        return out


def parse(filename, data, reference=False):
    suffix=Path(filename).suffix.lower()
    if len(data)>MAX_BYTES:
        raise ValueError("请导入 60 MB 以内的文件。")
    if suffix==".docx":
        result=docx(data,reference)
    elif suffix==".pdf" and reference:
        from pypdf import PdfReader
        pages=PdfReader(io.BytesIO(data))
        if len(pages.pages)>200:
            raise ValueError("请先将长 PDF 拆成单篇论文。")
        result=[]
        for pi,page in enumerate(pages.pages,1):
            raw=page.extract_text() or ""
            raw=re.sub(r"(?<=\w)-\s*\n(?=[a-z])","",raw)
            lines=[x.strip() for x in raw.splitlines() if x.strip() and not x.strip().isdigit()]
            buf=""
            for line in lines+[""]:
                if buf and (not line or kind(line)!="text" or kind(buf)!="text" or re.search(r"[.!?。！？]$",buf)):
                    result.append(block(buf,len(result),pi))
                    buf=""
                buf=(buf+" "+line).strip()
    elif suffix in (".txt",".md"):
        lines=data.decode("utf-8-sig").splitlines()
        result=[block(x.strip().lstrip("# ").strip(),i,style="heading" if x.startswith("#") else "") for i,x in enumerate(lines) if x.strip()]
    else:
        raise ValueError("正文可用 DOCX、TXT 或 Markdown。参考论文还可用文字版 PDF。")
    if not any(b["original"].strip() for b in result):
        raise ValueError("未提取到文字。扫描 PDF 请先做 OCR。")
    if sum(len(b["original"]) for b in result)>1500000:
        raise ValueError("文字量过大，请按篇拆分。")
    return result


def replace_runs(p,new):
    if protected(p) or p.localName!="p" or re.search(r"[\0-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]",new):
        raise ValueError("此段含复杂对象或特殊字符，未写入。")
    ts=[t for t in tags(p,"t") if t.namespaceURI==W]
    values=[text(t) for t in ts]
    owners=[i for i,v in enumerate(values) for c in v]
    old="".join(values)
    if old==new:
        return
    if not owners:
        raise ValueError("无法定位原段落。")
    out=[""]*len(ts)
    for action,a,b,c,d in difflib.SequenceMatcher(None,old,new,autojunk=max(len(old),len(new))>1600).get_opcodes():
        if action=="equal":
            for pos in range(a,b):
                out[owners[pos]]+=old[pos]
        elif c!=d:
            out[owners[min(a,len(owners)-1)]]+=new[c:d]
    assert "".join(out)==new
    for t,v in zip(ts,out):
        if text(t)==v:
            continue
        for child in list(t.childNodes):
            t.removeChild(child)
        t.setAttribute("xml:space","preserve")
        t.appendChild(p.ownerDocument.createTextNode(v))


def export(source, edits, objects=None):
    out=io.BytesIO()
    if not source:
        types='<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'
        rel='<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'
        ps=[]
        for row in edits:
            if not row["after"].strip():
                continue
            style='<w:rPr><w:b/><w:sz w:val="30"/></w:rPr>' if row.get("kind")=="heading" else ""
            ps.append('<w:p><w:r>'+style+'<w:t xml:space="preserve">'+html.escape(row["after"])+'</w:t></w:r></w:p>')
        with zipfile.ZipFile(out,"w",zipfile.ZIP_DEFLATED) as z:
            z.writestr("[Content_Types].xml",types)
            z.writestr("_rels/.rels",rel)
            z.writestr(MAIN,f'<w:document xmlns:w="{W}"><w:body>{"".join(ps)}<w:sectPr/></w:body></w:document>')
        return out.getvalue()
    with archive(source) as z,zipfile.ZipFile(out,"w") as target:
        tree=xml(z.read(MAIN))
        body=tags(tree,"body")[0]
        nodes=list(article_nodes(body))
        for item in edits:
            if item["before"]==item["after"]:
                continue
            p=nodes[int(item["id"])]
            if plain(p)!=item["before"]:
                raise ValueError("原稿与段落不符，请检查所选项目。")
            replace_runs(p,item["after"])
            if p.parentNode is body and not item["after"].strip() and not tags(p,"sectPr") and not tags(p,"bookmarkStart"):
                body.removeChild(p)
        images={}
        for k,op in (objects or {}).items():
            apply_object(tree,nodes[int(k)],op,z,images)
        raw=tree.toxml(encoding="utf-8")
        xml(raw)
        for f in z.infolist():
            content=raw if f.filename==MAIN else images.get(f.filename) or z.read(f)
            target.writestr(f,content)
    return out.getvalue()