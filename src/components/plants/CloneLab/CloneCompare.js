import styles from "./CloneLab.module.css";

// Chaaron clone ek table mein — row = baat, column = clone. Column pe click → wahi clone chuno
export default function CloneCompare({ clones, labels, active, onPick }) {
  const rows = [
    ["species", (c) => c.species],
    ["origin", (c) => c.origin],
    ["strength", (c) => c.strength],
    ["land", (c) => c.land],
  ];
  return (
    <div className={styles.compare}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col" aria-hidden="true" />
            {clones.map((c, i) => (
              <th key={c.id} scope="col" data-active={i === active}>
                <button type="button" className={styles.colBtn} onClick={() => onPick(i)}>
                  {c.code}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([key, get]) => (
            <tr key={key}>
              <th scope="row">{labels[key]}</th>
              {clones.map((c, i) => (
                <td key={c.id} data-active={i === active}>
                  {get(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
