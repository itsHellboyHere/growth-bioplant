import { tr } from "@/i18n/config";
import NurseryFile from "@/components/gallery/NurseryFile/NurseryFile";
import styles from "./FileBand.module.css";

// Ek file = ek gol kinaron wala band. Server par hi Hindi/English text chun kar client component ko dete hain.
export default function FileBand({ lang, file, ui }) {
  const L = (v) => tr(v, lang);
  const sheets = file.sheets.map((s) => ({
    image: s.image,
    code: L(s.code),
    title: L(s.title),
    detail: L(s.detail),
    alt: L(s.alt),
  }));
  return (
    <section id={"file-" + file.id} className={styles.band} aria-label={L(file.title)}>
      <NurseryFile
        no={file.no}
        noLabel={L(ui.noLabel)}
        title={L(file.title)}
        subtitle={L(file.subtitle)}
        line={L(file.line)}
        footer={L(ui.footer)}
        stamp={L(ui.stamp)}
        stampSub={L(ui.stampSub)}
        tag={file.tag}
        sheets={sheets}
        openLabel={L(ui.open)}
        closeLabel={L(ui.close)}
        height="min(100svh, 920px)"
      />
    </section>
  );
}
