'use client';

import { useState } from 'react';

type Screen =
  | 'home'
  | 'classes'
  | 'subjects'
  | 'religion'
  | 'mathBooks'
  | 'mathParts'
  | 'reader';

const groups = [
  { name: 'Lower Primary', classes: ['P1', 'P2', 'P3'] },
  { name: 'Upper Primary', classes: ['P4', 'P5', 'P6'] },
  { name: 'Junior', classes: ['J1', 'J2', 'J3'] },
  { name: 'Secondary', classes: ['S1', 'S2'] },
  {
    name: 'Teachers',
    classes: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'J1', 'J2', 'J3', 'S1', 'S2'],
  },
];

const baseSubjects = [
  'Math',
  'Science',
  'PPKn',
  'IPS',
  'English',
  'B. Indo',
  'Japanese',
  'Religion',
];

const religionOptions = [
  'Buddhist',
  'Christian',
  'Bahasa Indonesia',
  'Catholic',
];

const primaryReligionLinks: Record<string, string> = {
  Christian:
    'https://ap.wps.com/cms/docs/d/cbPaeeIONsFxD6df?sa=601.1074&refer=copylink',
  Catholic:
    'https://ap.wps.com/cms/docs/d/cbPaeeIONsFxD6df?sa=601.1074&refer=copylink',
  Buddhist:
    'https://ap.wps.com/cms/docs/d/cbPaeki5TJLPBKBP?sa=601.1074&refer=copylink',
  'Bahasa Indonesia':
    'https://drive.google.com/file/d/12kST53tCeTg-eApc_TBVfZCs7UwGi5F0/view?usp=drivesdk',
};

const japanesePDF =
  'https://drive.google.com/file/d/1GCYoYIK37PE-LsxwWuWyNE2es3KijCMP/preview';

const scribd3ATextbook =
  'https://www.scribd.com/document/757429799/3A-Think-Mathematics';

export default function Home() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedReligion, setSelectedReligion] = useState('');
  const [selectedPart, setSelectedPart] = useState('');
  const [selectedBookType, setSelectedBookType] = useState('');
  const [pageNumber, setPageNumber] = useState('1');
  const [currentPage, setCurrentPage] = useState(1);
  const [subjectPage, setSubjectPage] = useState(0);

  const subjects = [
    ...baseSubjects,
    ...(selectedClass.startsWith('J') ? ['Graphic.D'] : []),
    ...(selectedClass.startsWith('S')
      ? ['Graphic.D', 'Geography', 'Sociology']
      : []),
  ];

  const totalSubjectPages = Math.ceil(subjects.length / 4);
  const visibleSubjects = subjects.slice(
    subjectPage * 4,
    subjectPage * 4 + 4
  );

  function chooseGroup(group: string) {
    setSelectedGroup(group);
    setScreen('classes');
  }

  function chooseClass(className: string) {
    setSelectedClass(className);
    setSubjectPage(0);
    setScreen('subjects');
  }

  function chooseSubject(subject: string) {
    setSelectedSubject(subject);

    if (subject === 'Religion') {
      setScreen('religion');
    } else if (subject === 'Math' && selectedClass.startsWith('J')) {
      setScreen('mathBooks');
    } else {
      setSelectedReligion('');
      setSelectedPart('');
      setSelectedBookType('');
      setCurrentPage(1);
      setScreen('reader');
    }
  }

  function openReader(subject: string, religion = '') {
    setSelectedSubject(subject);
    setSelectedReligion(religion);
    setSelectedPart('');
    setSelectedBookType('');
    setCurrentPage(1);
    setScreen('reader');
  }

  function openMathPart(part: string, bookType: string) {
    setSelectedPart(part);
    setSelectedBookType(bookType);
    setCurrentPage(1);
    setScreen('reader');
  }

  function goBack() {
    if (screen === 'classes') setScreen('home');
    else if (screen === 'subjects') setScreen('classes');
    else if (screen === 'religion') setScreen('subjects');
    else if (screen === 'mathBooks') setScreen('subjects');
    else if (screen === 'mathParts') setScreen('mathBooks');
    else if (screen === 'reader') {
      if (selectedSubject === 'Religion') setScreen('religion');
      else if (selectedSubject === 'Math' && selectedClass.startsWith('J')) {
        setScreen('mathParts');
      } else setScreen('subjects');
    }
  }

  const isJapanese = selectedSubject === 'Japanese';

  const isJ3Textbook =
    selectedClass === 'J3' &&
    selectedPart === '3A' &&
    selectedBookType === 'Textbook';

  const readerTitle =
    selectedSubject === 'Religion'
      ? selectedReligion
      : selectedSubject === 'Math' && selectedPart
        ? `Think! Mathematics ${selectedPart} — ${selectedBookType}`
        : selectedSubject;

  return (
    <main className="app">
      <style jsx global>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          background: #f7f0e5;
          color: #46372b;
          font-family: Arial, Helvetica, sans-serif;
        }
        button { font: inherit; cursor: pointer; }
        .app {
          min-height: 100vh;
          padding: 28px 18px 50px;
        }
        .container {
          width: 100%;
          max-width: 850px;
          margin: 0 auto;
        }
        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 35px;
        }
        .brand {
          font-size: 25px;
          font-weight: 800;
          letter-spacing: -1px;
          color: #61472f;
        }
        .back {
          border: 1px solid #d8c8b3;
          background: #fffaf2;
          color: #61472f;
          padding: 10px 17px;
          border-radius: 12px;
          font-weight: 700;
        }
        .hero {
          text-align: center;
          padding: 45px 15px 35px;
        }
        .logo {
          font-size: 75px;
          margin-bottom: 8px;
        }
        h1 {
          font-size: clamp(32px, 6vw, 48px);
          margin: 0 0 12px;
          color: #61472f;
        }
        h2 {
          font-size: 27px;
          margin: 0 0 10px;
          color: #61472f;
        }
        .subtitle {
          color: #887761;
          line-height: 1.6;
          margin: 0 auto 25px;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
          margin-top: 25px;
        }
        .card {
          min-height: 105px;
          border: 1px solid #e4d5c2;
          border-radius: 18px;
          background: #fffaf2;
          color: #61472f;
          padding: 22px 15px;
          text-align: center;
          font-size: 18px;
          font-weight: 700;
          box-shadow: 0 3px 8px rgba(90, 65, 40, .04);
          transition: transform .15s, background .15s;
        }
        .card:hover {
          transform: translateY(-2px);
          background: #f1e4d2;
        }
        .small-card { min-height: 75px; }
        .section {
          text-align: center;
          margin-bottom: 20px;
        }
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          margin-top: 25px;
          color: #887761;
        }
        .pagination button {
          border: 1px solid #d8c8b3;
          background: #fffaf2;
          color: #61472f;
          padding: 9px 15px;
          border-radius: 10px;
          font-weight: 700;
        }
        .pagination button:disabled {
          opacity: .4;
          cursor: not-allowed;
        }
        .reader {
          background: #fffaf2;
          border: 1px solid #e4d5c2;
          border-radius: 18px;
          padding: 22px;
          margin-top: 20px;
        }
        .reader h2 { margin-bottom: 8px; }
        .reader-meta {
          color: #887761;
          font-size: 14px;
          margin-bottom: 20px;
        }
        .page-box {
          min-height: 270px;
          border: 1px dashed #d8c8b3;
          background: #fffdf9;
          border-radius: 14px;
          padding: 25px;
          line-height: 1.7;
          margin: 18px 0;
        }
        .page-controls {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 18px;
        }
        .page-controls button {
          border: 0;
          background: #76583b;
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
        }
        .page-controls input {
          width: 85px;
          padding: 10px;
          border: 1px solid #d8c8b3;
          border-radius: 10px;
          background: white;
          color: #46372b;
        }
        .pdf-frame {
          width: 100%;
          height: 650px;
          border: 1px solid #e4d5c2;
          border-radius: 12px;
          margin-top: 15px;
          background: white;
        }
        .notice {
          background: #f2e7d8;
          padding: 15px;
          border-radius: 12px;
          color: #70583f;
          line-height: 1.6;
          margin-top: 15px;
        }
        .link {
          display: inline-block;
          margin-top: 12px;
          background: #76583b;
          color: white;
          text-decoration: none;
          padding: 12px 17px;
          border-radius: 10px;
          font-weight: 700;
        }
        .footer {
          text-align: center;
          color: #a18e77;
          font-size: 13px;
          margin-top: 50px;
        }
        @media (max-width: 520px) {
          .grid { gap: 10px; }
          .card { font-size: 16px; min-height: 90px; }
          .pdf-frame { height: 500px; }
          .app { padding: 20px 13px 35px; }
        }
      `}</style>

      <div className="container">
        <header className="topbar">
          <div className="brand">NoBagDays</div>
          {screen !== 'home' && (
            <button className="back" onClick={goBack}>← Back</button>
          )}
        </header>

        {screen === 'home' && (
          <>
            <section className="hero">
              <div className="logo">🎒</div>
              <h1>NoBagDays</h1>
              <p className="subtitle">
                Your digital learning space. Choose your class to get started!
              </p>
              <div className="grid">
                {groups.map(group => (
                  <button
                    className="card"
                    key={group.name}
                    onClick={() => chooseGroup(group.name)}
                  >
                    {group.name}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}

        {screen === 'classes' && (
          <>
            <section className="section">
              <h2>{selectedGroup}</h2>
              <p className="subtitle">Choose your class.</p>
            </section>
            <div className="grid">
              {groups.find(g => g.name === selectedGroup)?.classes.map(c => (
                <button className="card" key={c} onClick={() => chooseClass(c)}>
                  {c}
                </button>
              ))}
            </div>
          </>
        )}

        {screen === 'subjects' && (
          <>
            <section className="section">
              <h2>{selectedClass} Subjects</h2>
              <p className="subtitle">
                Choose a subject to open your learning materials.
              </p>
            </section>
            <div className="grid">
              {visibleSubjects.map(subject => (
                <button
                  className="card"
                  key={subject}
                  onClick={() => chooseSubject(subject)}
                >
                  {subject}
                </button>
              ))}
            </div>
            {totalSubjectPages > 1 && (
              <div className="pagination">
                <button
                  disabled={subjectPage === 0}
                  onClick={() => setSubjectPage(p => p - 1)}
                >
                  Previous
                </button>
                <span>{subjectPage + 1} / {totalSubjectPages}</span>
                <button
                  disabled={subjectPage >= totalSubjectPages - 1}
                  onClick={() => setSubjectPage(p => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {screen === 'religion' && (
          <>
            <section className="section">
              <h2>Religion</h2>
              <p className="subtitle">Choose your Religion subject.</p>
            </section>
            <div className="grid">
              {religionOptions.map(option => (
                <button
                  className="card"
                  key={option}
                  onClick={() => openReader('Religion', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        )}

        {screen === 'mathBooks' && (
          <>
            <section className="section">
              <h2>Think! Mathematics</h2>
              <p className="subtitle">
                Choose the book level for {selectedClass}.
              </p>
            </section>
            <div className="grid">
              {(selectedClass === 'J1'
                ? ['1A', '1B']
                : selectedClass === 'J2'
                  ? ['2A', '2B']
                  : ['3A', '3B']
              ).map(part => (
                <button
                  className="card"
                  key={part}
                  onClick={() => {
                    setSelectedPart(part);
                    setScreen('mathParts');
                  }}
                >
                  {part}
                </button>
              ))}
            </div>
          </>
        )}

        {screen === 'mathParts' && (
          <>
            <section className="section">
              <h2>Think! Mathematics {selectedPart}</h2>
              <p className="subtitle">Choose a book type.</p>
            </section>
            <div className="grid">
              {['Textbook', 'Workbook'].map(type => (
                <button
                  className="card"
                  key={type}
                  onClick={() => openMathPart(selectedPart, type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </>
        )}

        {screen === 'reader' && (
          <div className="reader">
            <h2>{readerTitle}</h2>
            <div className="reader-meta">
              Class: {selectedClass}
              {selectedSubject === 'Math' && selectedPart
                ? ` • Think! Mathematics ${selectedPart}`
                : ''}
            </div>

            {isJapanese ? (
              <>
                <p>
                  Japanese learning material for {selectedClass}.
                </p>
                <iframe
                  className="pdf-frame"
                  src={japanesePDF}
                  title="Japanese PDF"
                  allow="autoplay"
                />
                <div className="notice">
                  If the PDF does not appear, check that the Google Drive file
                  is shared with viewers who have the link.
                </div>
                <a
                  className="link"
                  href="https://drive.google.com/file/d/1GCYoYIK37PE-LsxwWuWyNE2es3KijCMP/view"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open Japanese PDF
                </a>
              </>
            ) : selectedSubject === 'Religion' && selectedClass === 'P1' ? (
              <>
                <p>
                  Primary 1 learning material. Choose a book to open it.
                </p>
                <div className="grid">
                  {religionOptions.map(option => (
                    <div className="page-box" key={option}>
                      <h3>{option}</h3>
                      <a
                        className="link"
                        href={primaryReligionLinks[option]}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open {option} Book
                      </a>
                    </div>
                  ))}
                </div>
                <div className="notice">
                  Your textbook will open in a new tab. WPS Office or Google
                  Drive may ask you to sign in or request access.
                </div>
              </>
            ) : isJ3Textbook ? (
              <>
                <div className="notice">
                  Open the Think! Mathematics 3A Textbook using the link below.
                  You may need to sign in to Scribd to access it.
                </div>
                <a
                  className="link"
                  href={scribd3ATextbook}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open 3A Textbook on Scribd
                </a>
              </>
            ) : selectedSubject === 'Math' && selectedPart ? (
              <>
                <div className="notice">
                  The {selectedBookType} for Think! Mathematics {selectedPart}
                  has not been uploaded yet. You can add an authorised book
                  file or learning material here.
                </div>
                <div className="page-box">
                  <h3>Think! Mathematics {selectedPart}</h3>
                  <p>{selectedBookType}</p>
                  <p>
                    Learning materials for this book will appear here once
                    they are added.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="page-box">
                  <h3>{selectedSubject}</h3>
                  {selectedSubject === 'Religion' && (
                    <p>{selectedReligion} learning materials.</p>
                  )}
                  <p>
                    Your {selectedSubject} learning materials for {selectedClass}
                    will appear here.
                  </p>
                  <p>
                    This is a reader placeholder. Add your textbook PDF or
                    lesson content to display it here.
                  </p>
                  <p>Page {currentPage}</p>
                </div>

                <div className="page-controls">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage <= 1}
                  >
                    Previous
                  </button>
                  <span>Page</span>
                  <input
                    type="number"
                    min="1"
                    value={pageNumber}
                    onChange={e => setPageNumber(e.target.value)}
                  />
                  <button
                    onClick={() => {
                      const value = Number(pageNumber);
                      if (Number.isInteger(value) && value >= 1) {
                        setCurrentPage(value);
                      }
                    }}
                  >
                    Go
                  </button>
                  <button onClick={() => setCurrentPage(p => p + 1)}>
                    Next
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <footer className="footer">
          NoBagDays • Digital Learning Space
        </footer>
      </div>
    </main>
  );
}