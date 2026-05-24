import closeIcon from './assets/close.svg'
import minimizeIcon from './assets/minimize.svg'
import maximizeIcon from './assets/maximize.svg'

function App(): React.JSX.Element {
  return (
    <>
      <section className="main">
        <nav>
          <div className="nav-buttons">
            <button className="close" onClick={() => window.api.close()}>
              <img src={closeIcon} />
            </button>
            <button className="minimize" onClick={() => window.api.minimize()}>
              <img src={minimizeIcon} />
            </button>
            <button className="maximize" onClick={() => window.api.maximize()}>
              <img src={maximizeIcon} />
            </button>
          </div>
          <p className="title">bclock</p>
        </nav>
      </section>
    </>
  )
}

export default App
