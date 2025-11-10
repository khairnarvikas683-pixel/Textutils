import React from 'react';

export default function About(props) {
  let myStyle = {
    color: props.mode === 'dark' ? 'white' : '#042743',
    backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
  };

  return (
    <div className="container" style={myStyle}>
      <h2 className="my-3">About TextUtils</h2>
      <p>
        TextUtils is a simple React app that helps you analyze your text quickly and efficiently — 
        count words, characters, and change text case in one click!
      </p>
    </div>
  );
}
