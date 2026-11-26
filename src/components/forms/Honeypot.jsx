/** Campo trampa anti-spam: invisible para personas, los bots lo llenan. */
export default function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor="website">No llenar este campo</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={value ?? ''} onChange={onChange} />
    </div>
  );
}
