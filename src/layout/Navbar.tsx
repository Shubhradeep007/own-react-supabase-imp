import { useNavigate, Link } from 'react-router-dom'; // Import Link
import { useAppDispatch } from '../hooks/utils/Redux';
import { signOutThunk } from '../hooks/Redux-toolkit/Auth/AuthSlice';

const Navbar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(signOutThunk());
    navigate('/sign-in');
  };

  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Website</h1>

        {/* Navigation Links */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link
                to="/admin/add-product"
                className="text-lg hover:text-gray-300 transition-colors"
              >
                Add Product
              </Link>
            </li>
            <li>
              <Link
                to="/admin/product-list"
                className="text-lg hover:text-gray-300 transition-colors"
              >
                List of Product
              </Link>
            </li>
          </ul>
        </nav>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;