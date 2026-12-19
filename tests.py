"""All tests are synthetic and offline."""
import io
import json
import unittest
import zipfile
import tempfile
from pathlib import Path
import codexlink as c
import desk
from papers import split,parse,export,MAIN,W


class Tests(unittest.TestCase):
    def test_split(self):
        t="At 1.25 ms, Fig. 7 shows a peak. This is only an example. 中文句子。下一句。"
        self.assertEqual(len(split(t)),4)
        self.assertEqual("".join(split(t)),t)

    def test_word(self):
        src=export("",[dict(after="Testing & writing."),dict(after="A second paragraph.")])
        with zipfile.ZipFile(io.BytesIO(src))as z:
            parts={k:z.read(k) for k in z.namelist()}
        parts[MAIN]=parts[MAIN].replace(b"</w:body>",b'<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Item</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:p><w:r><w:drawing/></w:r></w:p></w:body>')
        parts["word/media/image.png"]=b"synthetic image"
        buf=io.BytesIO()
        with zipfile.ZipFile(buf,"w") as target:
            for k,v in parts.items():
                target.writestr(k,v)
        src=buf.getvalue()
        blocks=parse("sample.docx",src)
        self.assertEqual(blocks[2]["rows"][0][0][0],"Item")
        self.assertTrue(blocks[3]["locked"])
        edit=dict(id=blocks[0]["id"],before="Testing & writing.",after="Test 1 < 2 & 3.")
        edited=export(src,[edit])
        self.assertEqual(parse("sample.docx",edited)[0]["original"],edit["after"])
        with zipfile.ZipFile(io.BytesIO(edited)) as z:
            self.assertEqual(z.read("word/media/image.png"),parts["word/media/image.png"])
            self.assertIn(b"<w:tbl>",z.read(MAIN))
        with self.assertRaises(ValueError):
            export(src,[dict(edit,before="wrong original")])

    def test_template(self):
        src=export("",[dict(after="A deliberately long paragraph of example text. "*3) for _ in range(12)])
        with zipfile.ZipFile(io.BytesIO(src)) as z:
            content={k:z.read(k) for k in z.namelist()}
        content[MAIN]=content[MAIN].replace(b"<w:body>",b"<w:body><w:tbl><w:tr><w:tc>").replace(b"<w:sectPr/>",b"<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Data</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:p/></w:tc></w:tr></w:tbl><w:sectPr/>")
        stream=io.BytesIO()
        with zipfile.ZipFile(stream,"w")as z:
            for k,v in content.items():
                z.writestr(k,v)
        src=stream.getvalue()
        blocks=parse("article.docx",src)
        self.assertEqual(len(blocks),13)
        self.assertEqual(blocks[-1]["kind"],"table")
        edit=dict(id=blocks[3]["id"],before=blocks[3]["original"],after="Revised.")
        final=parse("article.docx",export(src,[edit]))
        self.assertEqual(final[3]["original"],"Revised.")
        self.assertEqual(final[-1]["rows"],blocks[-1]["rows"])

    def test_objects(self):
        src=export("",[dict(after="Title")])
        with zipfile.ZipFile(io.BytesIO(src)) as z:
            content={k:z.read(k) for k in z.namelist()}
        extra=b'<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Alpha</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:p xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math"><m:oMath><m:r><m:t>x</m:t></m:r></m:oMath></w:p><w:p><w:r><w:t>Fig. 1. Test</w:t></w:r></w:p>'
        content[MAIN]=content[MAIN].replace(b"<w:sectPr/>",extra+b"<w:sectPr/>")
        stream=io.BytesIO()
        with zipfile.ZipFile(stream,"w")as z:
            for k,v in content.items():
                z.writestr(k,v)
        src=stream.getvalue()
        b=parse("doc.docx",src)
        changed=export(src,[],{b[1]["id"]:dict(cells=["Beta"]),b[2]["id"]:dict(math=["y"])})
        final=parse("doc.docx",changed)
        self.assertEqual(final[1]["rows"][0][0][0],"Beta")
        self.assertEqual(final[2]["formula"],["y"])
        removed=export(src,[],{b[1]["id"]:dict(removed=True),b[3]["id"]:dict(removed=True,caption=True)})
        self.assertEqual(len(parse("doc.docx",removed)),2)

    def test_prompt_choices(self):
        source=(Path(__file__).parent/"web"/"app.js").read_text(encoding="utf8")
        groups=json.loads(source.split("const tipSets=",1)[1].split(",ideas=tipSets",1)[0])
        self.assertEqual([len(g[1])for g in groups],[8,4,4])
        self.assertEqual([g[0]for g in groups],["让表述更自然","论证与对照","细节与取舍"])

    def test_pdf(self):
        from pypdf import PdfWriter
        doc=PdfWriter()
        doc.add_blank_page(width=80,height=80)
        raw=io.BytesIO()
        doc.write(raw)
        with self.assertRaisesRegex(ValueError,"OCR"):
            parse("scan.pdf",raw.getvalue(),True)

    def setUp(self):
        self.data={"task":"语义对比","target":{"en":"Test.","kind":"text"},"papers":[
            {"id":"P1","units":[dict(id="P1."+str(i),kind="text",block=1 if i<4 else 2,en="Text.")for i in range(1,5)]}]}
        self.result={"answer":"已匹配","matches":[dict(first="P1.1",last="P1.2")]}

    def test_matching(self):
        self.assertEqual(c.validate(self.data,self.result)["matches"][0]["first"],"P1.1")
        for i,j in ((1,3),(3,4),(1,5),(2,1)):
            with self.assertRaises(ValueError):
                c.validate(self.data,dict(self.result,matches=[dict(first="P1."+str(i),last="P1."+str(j))]))

    def test_chat(self):
        desk.JOBS.clear()
        ident="synthetic-job"
        job=dict(id=ident,mode="dialog",data=self.data)
        desk.service("/submit",job)
        self.assertEqual(desk.service("/wait",{"seconds":0},True)[0]["id"],ident)
        desk.service("/progress",dict(id=ident,message="核对"),True)
        desk.service("/answer",dict(id=ident,result=self.result),True)
        self.assertEqual(desk.service("/jobs",{"ids":[ident]})["jobs"][0]["result"]["answer"],"已匹配")
        self.assertEqual(desk.service("/wait",{"seconds":0},True),[])
        self.assertFalse(desk.service("/offline",{},True)["online"])

    def test_cancel(self):
        ident="cancel-this"
        desk.service("/submit",dict(id=ident,mode="dialog",data=self.data))
        desk.service("/cancel",{"ids":[ident]})
        with self.assertRaises(ValueError):
            desk.service("/answer",dict(id=ident,result=self.result),True)


if __name__=="__main__":
    unittest.main(verbosity=2)
