
'use client';

import { useState, useEffect, useRef } from 'react';

interface HeaderProps {
  alertData: Array<{
    id: number;
    type: string;
    message: string;
    time: string;
    level: string;
    isRead: boolean;
  }>;
  markAsRead: (alertId: number) => void;
  markAllAsRead: () => void;
  getUnreadCount: () => number;
}

export default function Header({ alertData, markAsRead, markAllAsRead, getUnreadCount }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState('');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleString('zh-CN'));
    };
    
    // 立即更新一次
    updateTime();
    
    // 每秒更新时间
    const timer = setInterval(updateTime, 1000);
    
    return () => clearInterval(timer);
  }, []);

  // 点击外部关闭弹窗
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  return (
    <header className="bg-[#0F1C2D] border-b border-[#FF6B35]/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 flex items-center justify-center">
            <i className="ri-radar-line text-2xl text-[#FF6B35]"></i>
          </div>
          <h1 className="text-xl font-bold text-white">四足机器人智能巡检系统</h1>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-3 h-3 bg-[#00FF7F] rounded-full animate-pulse"></div>
            <span className="text-[#00FF7F]">系统正常</span>
          </div>
          
          <div className="text-sm text-gray-400">
            <span suppressHydrationWarning={true}>
              {currentTime || '2025/8/18 12:05:56'}
            </span>
          </div>
          
          <div className="relative" ref={notificationRef}>
            <button 
              onClick={toggleNotification}
              className="relative w-8 h-8 flex items-center justify-center rounded-full bg-[#FF6B35]/20 hover:bg-[#FF6B35]/30 transition-colors cursor-pointer"
            >
              <i className={`ri-notification-3-line text-[#FF6B35] ${getUnreadCount() > 0 ? 'animate-pulse' : ''}`}></i>
              {getUnreadCount() > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-bold">{getUnreadCount()}</span>
                </div>
              )}
            </button>

            {/* 通知下拉弹窗 */}
            {isNotificationOpen && (
              <div className="absolute top-10 right-0 w-80 bg-[#1A2332] border border-[#FF6B35]/20 rounded-lg shadow-2xl z-50 max-h-96 overflow-hidden">
                {/* 弹窗头部 */}
                <div className="p-4 border-b border-[#FF6B35]/10 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">消息通知</h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-400">{alertData.length} 条</span>
                    <button 
                      onClick={markAllAsRead}
                      className="px-2 py-1 bg-[#FF6B35] hover:bg-[#FF6B35]/80 text-white rounded text-xs transition-colors"
                    >
                      全部已读
                    </button>
                  </div>
                </div>
                
                {/* 消息列表 */}
                <div className="max-h-80 overflow-y-auto custom-scrollbar">
                  {alertData.length > 0 ? (
                    <div className="space-y-1">
                      {alertData.map((alert) => (
                        <div 
                          key={alert.id}
                          className={`p-3 hover:bg-[#2A3441] transition-colors cursor-pointer border-l-4 ${
                            alert.isRead 
                              ? 'border-gray-600 opacity-70' 
                              : 'border-red-500'
                          }`}
                          onClick={() => markAsRead(alert.id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                {!alert.isRead && (
                                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                )}
                                <span className={`inline-block w-2 h-2 rounded-full ${
                                  alert.level === 'high' ? 'bg-red-500' :
                                  alert.level === 'medium' ? 'bg-[#FFD166]' : 'bg-[#00FF7F]'
                                }`}></span>
                                <span className="text-sm font-medium text-white">{alert.type}</span>
                                <span className={`px-1 py-0.5 rounded text-xs ${
                                  alert.level === 'high' ? 'bg-red-500/20 text-red-400' :
                                  alert.level === 'medium' ? 'bg-[#FFD166]/20 text-[#FFD166]' : 'bg-[#00FF7F]/20 text-[#00FF7F]'
                                }`}>
                                  {alert.level === 'high' ? '紧急' : alert.level === 'medium' ? '中' : '一般'}
                                </span>
                              </div>
                              <p className="text-xs text-gray-300 mb-1 line-clamp-2">{alert.message}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-gray-500">{alert.time}</span>
                                {alert.isRead && (
                                  <span className="text-xs text-green-400">已读</span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-gray-400">
                      <i className="ri-notification-off-line text-3xl mb-2"></i>
                      <div className="text-sm">暂无消息</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-700 hover:bg-gray-600 transition-colors cursor-pointer">
            <i className="ri-user-line text-white"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
