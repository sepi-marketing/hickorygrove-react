import React from 'react';
import { Button, Rings } from '../components/Bits.jsx';

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="notfound__rings"><Rings count={12} /></div>
      <div className="container notfound__inner">
        <p className="eyebrow">404</p>
        <h1 className="display">This trail doesn’t go anywhere.</h1>
        <p>The page you were looking for isn’t here. Head back to camp and pick another path.</p>
        <Button to="/">Back to Hickory Grove</Button>
      </div>
    </section>
  );
}
