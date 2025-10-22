import '../css/components/Header.css'

function Header({ subtitle }) {
  return (<header>
    <h1>Agorea</h1><h2>{subtitle}</h2>
  </header>)
}

export default Header