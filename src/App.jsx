import { BrowserRouter} from "react-router-dom";
import "./App.css";

import AppRoutes from "./Routes/AppRoutes";
import AppDrawer from "./Components/AppDrawer/AppDrawer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
	return (
		<>
			<BrowserRouter>
				<AppRoutes />
				<AppDrawer />
				<ToastContainer 
					position="top-right" 
					autoClose={3000} 
					hideProgressBar={false}
					newestOnTop={false}
					closeOnClick
					rtl={false}
					pauseOnFocusLoss
					draggable
					pauseOnHover
					theme="colored"
				/>
			</BrowserRouter>
		</>
	);
}

export default App;
