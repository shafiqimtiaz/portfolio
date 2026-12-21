import AssistantChat from './components/AssistantChat';
import CaseStudy from './pages/CaseStudy';
import Portfolio from './pages/Portfolio';

export default function App() {
  return (
    <>
      {location.pathname === '/case-study' ? <CaseStudy /> : <Portfolio />}
      <AssistantChat />
    </>
  );
}
