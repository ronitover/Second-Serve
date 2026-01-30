function DonorFooter() {
  return (
    <footer className="p-8 text-center text-[#6b806c] dark:text-white/40 text-xs">
      <p>© 2026 SecondServe Redistribution Platform. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2">
        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
        <a className="hover:text-primary" href="#">Privacy Policy</a>
        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
        <a className="hover:text-primary" href="#">Terms of Service</a>
        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
        <a className="hover:text-primary" href="#">Support</a>
      </div>
    </footer>
  );
}

export default DonorFooter;
