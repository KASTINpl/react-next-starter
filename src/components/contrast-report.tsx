import { criteria } from "../lib/contrast";

export function ContrastReport({ ratio }: { ratio: number }) {
  // A rounded-up ratio can look like a pass just below a WCAG threshold.
  const display = (Math.floor(ratio * 100) / 100).toFixed(2);
  return (
    <section className="report" aria-labelledby="report-title">
      <div>
        <h2 id="report-title">Contrast report</h2>
        <p className="ratio" data-testid="ratio">
          {display}
          <small> : 1</small>
        </p>
        <p>Large text starts at 24 px, or 18.67 px in bold.</p>
      </div>
      <table>
        <caption className="sr-only">WCAG 2.2 text contrast results</caption>
        <thead>
          <tr>
            <th scope="col">Text size</th>
            <th scope="col">Level</th>
            <th scope="col">Minimum</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {criteria.map(({ text, level, minimum }) => (
            <tr key={text + level}>
              <th scope="row">{text}</th>
              <td>{level}</td>
              <td>{minimum} : 1</td>
              <td>
                <strong className={ratio >= minimum ? "pass" : "fail"}>
                  {ratio >= minimum ? "Pass" : "Fail"}
                </strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
