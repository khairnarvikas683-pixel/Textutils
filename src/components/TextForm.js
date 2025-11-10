import React, { useState } from 'react';

export default function TextForm(props) {
  const [text, setText] = useState('');

  // 🟩 Uppercase conversion
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert('Converted to Uppercase!', 'success');
  };

  // 🟦 Lowercase conversion
  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert('Converted to Lowercase!', 'success');
  };

  // 🟥 Clear text
  const handleClearClick = () => {
    setText('');
    props.showAlert('Text cleared!', 'success');
  };

  // 🟨 Copy text to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showAlert('Text copied to clipboard!', 'success');
  };

  // 🟧 Remove extra spaces
  const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/).join(' ');
    setText(newText.trim());
    props.showAlert('Extra spaces removed!', 'success');
  };

  // 🔹 Text change handler
  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <div className="container" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h2 className="mb-3">{props.heading}</h2>
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          style={{
            backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
            color: props.mode === 'dark' ? 'white' : '#042743'
          }}
          id="myBox"
          rows="8"
          placeholder="Enter text here..."
        ></textarea>

        <button disabled={text.length === 0} className="btn btn-primary my-3 mx-1" onClick={handleUpClick}>
          Convert to Uppercase
        </button>
        <button disabled={text.length === 0} className="btn btn-primary my-3 mx-1" onClick={handleLoClick}>
          Convert to Lowercase
        </button>
        <button disabled={text.length === 0} className="btn btn-success my-3 mx-1" onClick={handleCopy}>
          Copy Text
        </button>
        <button disabled={text.length === 0} className="btn btn-warning my-3 mx-1" onClick={handleExtraSpaces}>
          Remove Extra Spaces
        </button>
        <button disabled={text.length === 0} className="btn btn-danger my-3 mx-1" onClick={handleClearClick}>
          Clear Text
        </button>
      </div>

      <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
        <h3>Your Text Summary</h3>
        <p>
          {
            text.split(/\s+/).filter((element) => element.length !== 0).length
          }{' '}
          words, {text.length} characters
        </p>
        <p>
          {0.008 * text.split(/\s+/).filter((element) => element.length !== 0).length} Minutes read
        </p>

        <h3>Preview</h3>
        <p>{text.length > 0 ? text : 'Nothing to preview!'}</p>
      </div>
    </>
  );
}
