import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import TaskBoard from './components/TaskBoard/TaskBoard.jsx';

export default function App() {
  return (
    <div className="App">
      <Header />
      <TaskBoard/>
      <Footer />
    </div>
  );
}
