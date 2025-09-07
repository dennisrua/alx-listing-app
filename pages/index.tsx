import Card from '../components/common/Card';
import Button from '../components/common/Button';

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">ALX Listing App</h1>

      <Card
        title="Sample Property"
        description="A beautiful property available for booking."
        image="/assets/List 1.png"
      />

      <div className="mt-4">
        <Button label="Book Now" onClick={() => alert('Booking...')} />
      </div>
    </div>
  );
}
