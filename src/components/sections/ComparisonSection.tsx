const ROWS = [
  {
    feature: 'Service Location',
    local: 'Roadside / small shop',
    oem: 'Drop-off far away (1–2 days)',
    hm: 'Your Doorstep + Legacy Workshop',
    localNo: false,
  },
  {
    feature: 'Upfront Pricing',
    local: 'Estimates vary wildly',
    oem: 'High dealer markups',
    hm: 'Fixed quote, up to 40% lower',
    localNo: true,
  },
  {
    feature: 'Parts Quality',
    local: 'Unverified aftermarket',
    oem: 'OEM genuine',
    hm: '100% Genuine OEM/OES per VIN',
    localNo: false,
  },
  {
    feature: 'Luxury Car Expertise',
    local: 'Limited tools',
    oem: 'Brand-specific only',
    hm: 'BMW, Merc, Audi, Porsche trained',
    localNo: true,
  },
  {
    feature: 'Digital Tracking',
    local: 'Paper slip only',
    oem: 'Basic SMS alerts',
    hm: 'Live WhatsApp photos & OBD report',
    localNo: true,
  },
  {
    feature: 'Warranty',
    local: 'None',
    oem: 'Limited',
    hm: '30-Day / 1,000-km Warranty',
    localNo: false,
  },
] as const;

export function ComparisonSection() {
  return (
    <section className="section" id="why-us">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">HYBRID ADVANTAGE</p>
          <h2 className="section-title">
            Why choose <span>DriveMechanic?</span>
          </h2>
          <p className="section-desc">
            OEM precision &amp; genuine spares — without the dealership waiting room or surprise
            bills.
          </p>
        </div>

        <div className="table-wrap">
          <table className="compare-table">
            <caption className="visually-hidden">
              Comparison between Local Mechanic, Authorized OEM Workshop, and DriveMechanic Hybrid
            </caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Local Mechanic</th>
                <th scope="col">OEM Workshop</th>
                <th scope="col" className="col-highlight">DriveMechanic Hybrid</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>
                    {row.localNo ? <span className="check-no" aria-hidden="true">–</span> : null}
                    {row.local}
                  </td>
                  <td>{row.oem}</td>
                  <td className="col-highlight">
                    <span className="check-yes" aria-hidden="true">✓</span>
                    {row.hm}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
