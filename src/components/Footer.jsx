export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <p>© {year} Anthony Clyde Menis. All rights reserved.</p>
    </footer>
  )
}