import './Layout.css';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Layout({ children, topbarTitle = 'Analytics Dashboard', topbarMeta = '' }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar title={topbarTitle} subtitle={topbarMeta} />
        {children}
      </div>
    </div>
  );
}
