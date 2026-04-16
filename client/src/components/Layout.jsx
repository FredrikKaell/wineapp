// components/Layout.jsx
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import '../App.css';

function Layout() {
    return (
        <div className="App">
            <div className='navigation'>
                <Navbar />
            </div>
            <div className='main-content'>
                <Outlet />  {/* Här renderas dina pages */}
            </div>
        </div>
    );
}

export default Layout;