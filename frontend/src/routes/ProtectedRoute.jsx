import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, role } = useAuth();
  if (!user || !role?.permissions?.length) return <h2>Không có quyền truy cập</h2>;
  return children;
}
