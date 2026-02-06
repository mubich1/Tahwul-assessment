import { Timeline } from 'antd';

const TimelineSection = () => {
  const timelineItems = [
    {
      title: 'Mar 17',
      content: 'Kickoff Workshop',
      color: 'green',
    },
    {
      title: 'March 18',
      content: 'Data Collection',
      color: 'green',
    },
    {
      title: 'May 8',
      content: 'Initial Phase',
      color: 'red', // Ant Design uses red for warning/error status
    },
    {
      title: 'May 9–July 12',
      content: 'Verification',
      color: 'red',
    },
    {
      title: 'July 13',
      content: 'Completion Reviews',
      color: 'red',
    },
    {
      title: 'August 21',
      content: 'Cycle Conclusion',
      color: 'red',
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)' }}>
      <h1 className='text-[16px] mb-6 font-bold'>Project Timeline</h1>
      <Timeline
        mode="start" 
        orientation="horizontal" 
        items={timelineItems}
        className='flex mt-5'
      />
    </div>
  );
};

export default TimelineSection;