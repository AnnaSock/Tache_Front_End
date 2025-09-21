import AppRoute from "../routes/route";
import PageConnexion from "./connexions/PageConnexion";
import MyAuthProvider from "./contexts/auth/AuthContext";

export default function AppTache() {
  return (
    <div>
       <MyAuthProvider>
         <AppRoute></AppRoute>
       </MyAuthProvider>
    </div>
  )
}
