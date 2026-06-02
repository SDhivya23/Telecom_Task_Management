import HazardManagement from '../shared/HazardManagement';
import AdminMenu from '../menu/AdminMenu';

export default function AdminHazards() {
  return <HazardManagement MenuComponent={AdminMenu} />;
}