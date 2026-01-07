
import './App.css';
import AccordionUsage from './components/AccordionUsage';
import AnchorTemporaryDrawer from './components/AnchorTemporaryDrawer';
import BasicTable from './components/BasicTable';
import ButtonAppBar from './components/ButtonAppBar';
import DenseMenu from './components/DenseMenu';
import MediaCard from './components/MediaCard';

function App() {
  return (
    <div className="App">
     <ButtonAppBar/>
     <DenseMenu/>
      <AnchorTemporaryDrawer/> 
     <BasicTable/>
     <hr/>
     <MediaCard/>
     <AccordionUsage/>
    </div>
  );
}

export default App;
