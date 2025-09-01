import { NavLink, Link } from 'react-router-dom'
import styles from './Navbar.module.css'
import { useContext, useState, useEffect } from 'react'
import { TokenContext } from '../../Context/TokenContext'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const { token, setToken } = useContext(TokenContext);
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  async function logout() {
    setIsLoading(true);
    
    setTimeout(() => {
      localStorage.removeItem("userToken");
      setToken(null);
      setIsLoading(false);
      navigate("/login");
    }, 800);
  }

  function handleSearch(e) {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  }

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className="navbar-start">
        <Link 
          className={styles.navbarBrand} 
          to="/"
        >
          Linked Posts
        </Link>
      </div>

      <div className="navbar-end">
        <div className={styles.searchContainer}>
          <form onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Search posts..." 
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        <div className="dropdown dropdown-end">
          <div 
            tabIndex={0} 
            role="button" 
            className={styles.avatarButton}
          >
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  className={styles.avatarImage}
                  alt="User avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" 
                />
              </div>
            </div>
          </div>
          
          <ul
            tabIndex={0}
            className={`${styles.dropdownMenu} dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow`}
          >
            {token ? (
              <>
                <li className={styles.menuItem}>
                  <NavLink 
                    className={({ isActive }) => 
                      `${styles.menuLink} ${styles.userPosts} ${isActive ? styles.active : ''}`
                    }
                    to="/userposts"
                  >
                    📝 My Posts
                  </NavLink>
                </li>
                
                <li className={styles.menuItem}>
                  <NavLink 
                    className={({ isActive }) => 
                      `${styles.menuLink} ${isActive ? styles.active : ''}`
                    }
                    to="/"
                  >
                    🏠 Home
                  </NavLink>
                </li>
                
                <li className={styles.menuItem}>
                  <button 
                    className={`${styles.menuLink} ${styles.logout} ${isLoading ? styles.loading : ''}`}
                    onClick={logout}
                    disabled={isLoading}
                  >
                    {isLoading ? '⏳ Logging out...' : '🚪 Logout'}
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className={styles.menuItem}>
                  <NavLink 
                    className={({ isActive }) => 
                      `${styles.menuLink} ${styles.login} ${isActive ? styles.active : ''}`
                    }
                    to="/login"
                  >
                    🔑 Login
                  </NavLink>
                </li>
                
                <li className={styles.menuItem}>
                  <NavLink 
                    className={({ isActive }) => 
                      `${styles.menuLink} ${styles.register} ${isActive ? styles.active : ''}`
                    }
                    to="/register"
                  >
                    ✨ Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}