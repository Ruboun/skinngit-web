/** A phone body around a real app screen (390 × 844). Size it by setting the width. */
export default function PhoneFrame({ className = '', children }) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-frame-screen">{children}</div>
      <span className="phone-frame-cam" aria-hidden="true" />
    </div>
  );
}
