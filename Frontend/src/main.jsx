import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { appStore } from './app/store.js'
import { Provider } from 'react-redux'
import { Toaster } from 'sonner'
import { useLoadUserQuery } from './features/api/authApi'
import LoadingSpinner from './components/LoadingSpinner.jsx'
const Custom =({children}) =>{
  const {isLoading} = useLoadUserQuery();
  return isLoading ? <LoadingSpinner /> : children;
}
 
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <Provider store={appStore}>
      <Custom>
    <App />
    <Toaster />
    </Custom> 
    </Provider>
  </StrictMode>,
)
