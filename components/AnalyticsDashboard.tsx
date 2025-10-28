import React from 'react';
import { AnalyticsData } from '../types';

interface AnalyticsDashboardProps {
    analytics: AnalyticsData;
}

const AnalyticsCard: React.FC<{ title: string; children: React.ReactNode; icon: string; }> = ({ title, children, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 flex items-center mb-4">
            <span className="text-2xl mr-3">{icon}</span>
            {title}
        </h3>
        {children}
    </div>
);

const EngagementChart: React.FC<{ data: { month: string; rsvps: number }[] }> = ({ data }) => {
    const maxRsvps = Math.max(...data.map(d => d.rsvps), 0) || 1;
    return (
        <div className="flex justify-between items-end space-x-2 h-48 p-4 bg-very-light-gray rounded-lg">
            {data.map(({ month, rsvps }) => (
                <div key={month} className="flex-1 flex flex-col items-center">
                    <div
                        className="w-full bg-google-blue hover:bg-strong-blue transition-colors rounded-t-md"
                        style={{ height: `${(rsvps / maxRsvps) * 100}%` }}
                        title={`${rsvps} RSVPs`}
                    ></div>
                    <span className="text-xs font-semibold text-gray-500 mt-2">{month}</span>
                </div>
            ))}
        </div>
    );
};

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ analytics }) => {
    const { rsvpTrends, topEvents, attendanceRate, activeMembers } = analytics;
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="lg:col-span-2">
                <AnalyticsCard title="Engagement Growth (RSVPs/Month)" icon="📈">
                    <EngagementChart data={rsvpTrends} />
                </AnalyticsCard>
            </div>

            <AnalyticsCard title="Top Performing Events" icon="🏆">
                <ul className="space-y-3">
                    {topEvents.map(event => (
                        <li key={event.title} className="flex justify-between items-center text-gray-700">
                            <span>{event.title}</span>
                            <span className="font-bold text-strong-blue">{event.rsvps} RSVPs</span>
                        </li>
                    ))}
                </ul>
            </AnalyticsCard>
            
            <AnalyticsCard title="Key Metrics" icon="📊">
                <div className="space-y-4">
                    <div>
                        <p className="text-lg font-semibold text-gray-600">Average Attendance Rate</p>
                        <p className="text-3xl font-bold text-google-green">{attendanceRate}%</p>
                    </div>
                </div>
            </AnalyticsCard>

            <div className="lg:col-span-2">
                 <AnalyticsCard title="Most Active Members" icon="🌟">
                    <ul className="divide-y divide-gray-200">
                        {activeMembers.map(member => (
                            <li key={member.name} className="py-3 flex justify-between items-center">
                                <span className="font-semibold text-gray-700">{member.name}</span>
                                <span className="text-sm bg-google-blue text-white font-bold px-3 py-1 rounded-full">{member.rsvps} Events RSVP'd</span>
                            </li>
                        ))}
                    </ul>
                </AnalyticsCard>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;