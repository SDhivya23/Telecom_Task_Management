import HazardManagement from '../shared/HazardManagement';
import EngineerMenu from '../menu/EngineerMenu';

export default function HazardView() {
  return <HazardManagement MenuComponent={EngineerMenu} />;
}
