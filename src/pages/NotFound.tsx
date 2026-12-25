import { Link } from 'react-router';
import StatusMessage from '../components/StatusMessage';

export default function NotFound() {
  return (
    <StatusMessage title="Page not found">
      <Link to="/" className="btn-outline">
        Back to Home
      </Link>
    </StatusMessage>
  );
}
