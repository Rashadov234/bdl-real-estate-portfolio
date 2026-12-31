import './Footer.css';

const DISCLOSURE_URL = 'https://www.bdl.gov.lb/realestate.php';
const EXCEL_FILE_URL =
  'https://www.banqueduliban.gov.lb/CB%20Com/BDLRealEstate/BDLREFA_PROPERTIES.xlsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p>
          Source: Banque du Liban <a href={DISCLOSURE_URL}>real-estate disclosure</a> (
          <a href={EXCEL_FILE_URL}>Excel file</a>), compiled August 2026 by Gherbal Initiative.
          District outlines: Gherbal municipalities and villages atlas.
        </p>
        <p>
          Land totals count a parcel once when several units share it, as Gherbal's dashboard does.
          Governorates follow the disclosure, which lists Jezzine under Nabatieh. Descriptions are
          the bank's own Arabic text; English place names and property types are translations made
          for this page.
        </p>
        <p>Not from the disclosure: a football pitch of 105 by 68 m, used for size comparisons.</p>
      </div>
    </footer>
  );
}
