import { useState } from 'react';
import TopBar from './components/TopBar.jsx';
import Hero from './components/Hero.jsx';
import SectionNav from './components/SectionNav.jsx';
import MapSection from './components/map/MapSection.jsx';
import PortfolioSection from './components/portfolio/PortfolioSection.jsx';
import KeyFiguresSection from './components/KeyFiguresSection.jsx';
import RecordsSection from './components/records/RecordsSection.jsx';
import DeedDialog from './components/deed/DeedDialog.jsx';
import Footer from './components/Footer.jsx';
import { usePortfolio } from './hooks/usePortfolio.js';
import { useRecordFilters } from './hooks/useRecordFilters.js';

export default function App() {
  const { portfolio, hasError } = usePortfolio();
  const recordFilters = useRecordFilters();

  // The deed shown in the pop-up: a list of records and the position in it.
  // null means the pop-up is closed.
  const [openDeed, setOpenDeed] = useState(null);

  function openDeedFromList(record, records) {
    setOpenDeed({ records, index: records.indexOf(record) });
  }

  // Clicking a bar in the Portfolio section filters the records table and scrolls to it.
  function showInRecordsTable(filters) {
    recordFilters.replaceFilters(filters);
    requestAnimationFrame(() => document.getElementById('records').scrollIntoView());
  }

  return (
    <>
      <TopBar />
      <Hero />
      <SectionNav />

      <MapSection portfolio={portfolio} hasError={hasError} onOpenDeed={openDeedFromList} />
      <PortfolioSection portfolio={portfolio} onSelectBar={showInRecordsTable} />
      <KeyFiguresSection />
      <RecordsSection
        portfolio={portfolio}
        recordFilters={recordFilters}
        onOpenDeed={openDeedFromList}
      />

      <Footer />

      <DeedDialog
        deed={openDeed}
        onStepTo={(index) => setOpenDeed({ ...openDeed, index })}
        onClose={() => setOpenDeed(null)}
      />
    </>
  );
}
