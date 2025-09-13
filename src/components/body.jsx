import React, { useState } from 'react';
import data from './questions.json';

function Body() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [showError, setShowError] = useState({});

  const handleNext = () => setCurrent(prev => Math.min(prev + 1, data.length - 1));
  const handlePrev = () => setCurrent(prev => Math.max(prev - 1, 0));
  const handleSkip = () => {
    setSelected(prev => ({ ...prev, [current]: undefined }));
    setShowError(prev => ({ ...prev, [current]: undefined }));
    setCurrent(prev => Math.min(prev + 1, data.length - 1));
  };

  const handleOptionClick = (index) => {
    setSelected(prev => ({ ...prev, [current]: index }));
    if (index !== data[current].answer) {
      setShowError(prev => ({ ...prev, [current]: true }));
    } else {
      setShowError(prev => ({ ...prev, [current]: false }));
    }
  };

  const styles = {
    card: {
      background: '#fff',
      borderRadius: '24px',
      boxShadow: '0 2px 11px 0 rgba(60,72,120,.09)',
      padding: '34px 36px 24px 36px',
      maxWidth: '480px',
      margin: '40px auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch',
    },
    header: {
      fontWeight: 700,
      fontSize: '24px',
      marginBottom: '8px',
    },
    subheader: {
      fontSize: '18px',
      marginBottom: '24px',
    },
    optionsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '32px',
    },
    option: {
      background: '#f6f6f6',
      border: '1px solid #dedede',
      borderRadius: '9px',
      padding: '14px 0',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'background 0.2s, border 0.2s',
      textAlign: 'center',
      outline: 'none',
    },
    optionSelected: {
      background: '#d8ebfa',
      border: '2px solid #418afc',
      fontWeight: 600,
      color: '#147efb',
    },
    optionSelectedCorrect: {
      background: '#c8e6c9',
      border: '2px solid #58b043',
      fontWeight: 600,
      color: '#22ab33',
    },
    optionCorrect: {
      background: '#c8e6c9',
      border: '2px solid #58b043',
      fontWeight: 600,
      color: '#22ab33',
    },
    navRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '8px',
      gap: '16px',
    },
    btn: {
      padding: '10px 32px',
      borderRadius: '7px',
      border: 'none',
      fontWeight: 'bold',
      fontSize: '15px',
      cursor: 'pointer',
      transition: 'background 0.2s',
      minWidth: '90px',
    },
    prevBtn: {
      background: '#eaeaea',
      color: '#838383',
    },
    skipBtn: {
      background: '#ffa726',
      color: '#fff',
    },
    nextBtn: {
      background: '#19bc6b',
      color: '#fff',
    },
    btnActive: {
      cursor: 'pointer',
      opacity: 1,
    },
    btnDisabled: {
      cursor: 'not-allowed',
      opacity: 0.7,
    },
    errorMessage: {
      background: '#ffeaea',
      color: '#d8000c',
      border: '1px solid #d8000c',
      borderRadius: '7px',
      marginTop: '10px',
      padding: '10px',
      fontWeight: 'bold',
      textAlign: 'center',
    },
  };

  const q = data[current];

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        Question {current + 1} of {data.length}
      </div>
      <div style={styles.subheader}>
        {q.question}
      </div>
      <div style={styles.optionsList}>
        {q.options.map((opt, i) => {
          let optionStyle = styles.option;

          if (selected[current] !== undefined) {
            // If selected, apply green if correct, blue if incorrect
            if (selected[current] === i && selected[current] === q.answer) {
              optionStyle = { ...optionStyle, ...styles.optionSelectedCorrect };
            } else if (selected[current] === i) {
              optionStyle = { ...optionStyle, ...styles.optionSelected };
            }
            // If answer is wrong, show correct option in green
            if (showError[current] && q.answer === i) {
              optionStyle = { ...optionStyle, ...styles.optionCorrect };
            }
          }
          return (
            <div
              key={i}
              style={optionStyle}
              onClick={() => selected[current] === undefined && handleOptionClick(i)}
              tabIndex={0}
            >
              {opt}
            </div>
          );
        })}
      </div>
      {/* Error message for wrong selection */}
      {showError[current] === true &&
        selected[current] !== undefined &&
        selected[current] !== q.answer && (
        <div style={styles.errorMessage}>
          Incorrect! The correct option is:<br />
          <b>{q.options[q.answer]}</b>
        </div>
      )}
      <div style={styles.navRow}>
        <button
          style={{
            ...styles.btn,
            ...styles.prevBtn,
            ...(current > 0 ? styles.btnActive : styles.btnDisabled)
          }}
          onClick={handlePrev}
          disabled={current === 0}
        >
          Previous
        </button>
        <button
          style={{
            ...styles.btn,
            ...styles.skipBtn
          }}
          onClick={handleSkip}
        >
          Skip
        </button>
        <button
          style={{
            ...styles.btn,
            ...styles.nextBtn,
            ...(current < data.length - 1 ? styles.btnActive : styles.btnDisabled)
          }}
          onClick={handleNext}
          disabled={current === data.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Body;
