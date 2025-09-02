
'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import DashboardMain from '../components/DashboardMain';
import RobotControlPanel from '../components/RobotControlPanel';
import ExcavationMonitoring from '../components/ExcavationMonitoring';
import DefectDetection from '../components/DefectDetection';
import SafetyWarning from '../components/SafetyWarning';


export default function Home() {
  const [activeModule, setActiveModule] = useState('dashboard');
  
  // 全局预警数据状态
  const [alertData, setAlertData] = useState([
    { id: 1, type: '安全预警', message: '检测到未佩戴安全帽人员', time: '2分钟前', level: 'high', isRead: false },
    { id: 2, type: '设备异常', message: '机械狗设备状态异常', time: '5分钟前', level: 'medium', isRead: false },
    { id: 3, type: '质量问题', message: '隧道K125+300处发现衬砌空鼓', time: '8分钟前', level: 'high', isRead: true },
    { id: 4, type: '系统提示', message: '今日点云数据采集完成', time: '15分钟前', level: 'low', isRead: true },
    { id: 5, type: '环境监测', message: '隧道内温度偏高，建议加强通风', time: '10分钟前', level: 'medium', isRead: false },
    { id: 6, type: '数据同步', message: '今日数据采集完成，共获取点云数据 2.3GB', time: '12分钟前', level: 'low', isRead: true },
  ]);

  // 获取未读消息数量
  const getUnreadCount = () => {
    return alertData.filter(alert => !alert.isRead).length;
  };

  // 标记单个消息为已读
  const markAsRead = (alertId: number) => {
    setAlertData(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  // 标记所有消息为已读
  const markAllAsRead = () => {
    setAlertData(prev => prev.map(alert => ({ ...alert, isRead: true })));
  };

  const renderMainContent = () => {
    switch (activeModule) {
      case 'robot':
        return <RobotControlPanel />;
      case 'excavation':
        return <ExcavationMonitoring />;
      case 'defect':
        return <DefectDetection />;
      case 'safety':
        return <SafetyWarning />;

      default:
        return <DashboardMain alertData={alertData} markAsRead={markAsRead} markAllAsRead={markAllAsRead} getUnreadCount={getUnreadCount} />;
    }
  };

  return (
    <div className="h-screen bg-[#0F1C2D] text-white flex flex-col overflow-hidden">
      <Header alertData={alertData} markAsRead={markAsRead} markAllAsRead={markAllAsRead} getUnreadCount={getUnreadCount} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
        <main className="flex-1 p-6 overflow-y-auto">
          {renderMainContent()}
        </main>
      </div>
    </div>
  );
}
