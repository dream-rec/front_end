
'use client';

import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import SRSVideoPlayer from './SRSVideoPlayer';

export default function RobotControlPanel() {
  const [selectedRobot, setSelectedRobot] = useState('robot-01');
  const [controlMode, setControlMode] = useState('auto');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // 模拟巡检图片数据
  const inspectionImages = [
    { id: 1, url: '/pointcloud-model.png', location: 'K125+200', time: '09:15:32', description: '隧道入口处巡检' },
    { id: 2, url: '/bim-model.jpg', location: 'K125+250', time: '09:42:18', description: '左侧壁面检查' },
    { id: 3, url: '/sfm-reconstruction.png', location: 'K125+300', time: '10:15:47', description: '拱顶部位巡检' },
    { id: 4, url: '/excavation-pointcloud.png', location: 'K125+350', time: '10:38:22', description: '右侧壁面检查' },
    { id: 5, url: '/pointcloud-model.png', location: 'K125+400', time: '11:02:55', description: '出口段巡检' },
    { id: 6, url: '/bim-model.jpg', location: 'K125+450', time: '11:25:14', description: '设备检查' },
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % inspectionImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + inspectionImages.length) % inspectionImages.length);
  };

  // Robot data state
  const [robotList, setRobotList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [socket, setSocket] = useState<Socket | null>(null);

  // Initialize WebSocket connection and fetch initial data
  useEffect(() => {
    // Fetch initial robot data from API
    const fetchRobots = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/robots`);
        if (response.ok) {
          const data = await response.json();
          if (data.robots && data.robots.length > 0) {
            const formattedRobots = data.robots.map((robot: any) => ({
              id: robot.robotId,
              name: robot.name,
              status: robot.status,
              battery: robot.battery,
              location: robot.location
            }));
            setRobotList(formattedRobots);
            return; // Exit early if API data was successful
          }
        }
        
        // If API response doesn't have robots data, use fallback
        setRobotList([
          { id: 'robot-01', name: '机械狗#01', status: 'active', battery: 78, location: '隧道K125+300' },
          { id: 'robot-02', name: '机械狗#02', status: 'charging', battery: 45, location: '充电站A' },
          { id: 'robot-03', name: '机械狗#03', status: 'active', battery: 92, location: '隧道K125+450' },
          { id: 'robot-04', name: '机械狗#04', status: 'offline', battery: 12, location: '维护区' },
          { id: 'robot-05', name: '机械狗#05', status: 'active', battery: 67, location: '隧道K125+200' },
          { id: 'robot-06', name: '机械狗#06', status: 'charging', battery: 58, location: '充电站B' },
        ]);
      } catch (error) {
        console.error('Failed to fetch robots:', error);
        // Set fallback data if API fails
        setRobotList([
          { id: 'robot-01', name: '机械狗#01', status: 'active', battery: 78, location: '隧道K125+300' },
          { id: 'robot-02', name: '机械狗#02', status: 'charging', battery: 45, location: '充电站A' },
          { id: 'robot-03', name: '机械狗#03', status: 'active', battery: 92, location: '隧道K125+450' },
          { id: 'robot-04', name: '机械狗#04', status: 'offline', battery: 12, location: '维护区' },
          { id: 'robot-05', name: '机械狗#05', status: 'active', battery: 67, location: '隧道K125+200' },
          { id: 'robot-06', name: '机械狗#06', status: 'charging', battery: 58, location: '充电站B' },
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    // Initialize WebSocket connection
    const newSocket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001');
    setSocket(newSocket);

    // Listen for real-time robot updates
    newSocket.on('robotUpdate', (data: any) => {
      setRobotList(prev => prev.map(robot => 
        robot.id === data.robotId 
          ? { 
              id: data.robotId, 
              name: data.name, 
              status: data.status, 
              battery: data.battery, 
              location: data.location 
            }
          : robot
      ));
    });

    // Listen for battery updates specifically
    newSocket.on('batteryUpdate', (data: any) => {
      setRobotList(prev => prev.map(robot => 
        robot.id === data.robotId 
          ? { ...robot, battery: data.battery }
          : robot
      ));
    });

    // Fetch initial data
    fetchRobots();

    // Cleanup on unmount
    return () => {
      newSocket.disconnect();
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Fullscreen Video Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center">
          <div className="w-full h-full p-4">
            <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20 h-full flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-white">实时视频监控 - 全屏模式</h3>
                <button 
                  onClick={toggleFullscreen}
                  className="px-4 py-2 bg-[#FF6B35] text-white rounded-lg text-sm font-medium hover:bg-[#FF6B35]/80 transition-colors"
                >
                  <i className="ri-fullscreen-exit-line mr-2"></i>退出全屏
                </button>
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <SRSVideoPlayer 
                  robotId={selectedRobot}
                  className="w-full h-full"
                />
              </div>
              
              <div className="mt-6 flex justify-between items-center">
                <div className="flex space-x-4">
                  {/* <button className="px-4 py-2 bg-[#2A3441] text-gray-300 rounded-lg text-sm hover:bg-[#374151] transition-colors">
                    <i className="ri-record-circle-line mr-2"></i>录制
                  </button>
                  <button className="px-4 py-2 bg-[#2A3441] text-gray-300 rounded-lg text-sm hover:bg-[#374151] transition-colors">
                    <i className="ri-camera-line mr-2"></i>截图
                  </button> */}
                </div>
                <div className="text-lg text-gray-400">
                  信号强度: 95% | 延迟: 20ms
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
    <div className={`space-y-6 ${isFullscreen ? 'hidden' : ''}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">机械狗控制台</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[600px]">
        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20 flex flex-col h-full">
          <h3 className="text-lg font-semibold text-white mb-4">设备列表</h3>
          <div className="flex-1 space-y-3 overflow-y-auto custom-scrollbar max-h-[500px]">
            {isLoading ? (
              // Loading state
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF6B35] mx-auto mb-2"></div>
                  <p className="text-gray-400 text-sm">加载设备数据中...</p>
                </div>
              </div>
            ) : robotList.length === 0 ? (
              // No data state
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <i className="ri-robot-line text-gray-500 text-4xl mb-2"></i>
                  <p className="text-gray-400 text-sm">暂无设备数据</p>
                </div>
              </div>
            ) : (
              // Robot list
              robotList.map((robot) => (
                <div
                  key={robot.id}
                  onClick={() => setSelectedRobot(robot.id)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedRobot === robot.id
                      ? 'bg-[#FF6B35]/20 border border-[#FF6B35]/30'
                      : 'bg-[#2A3441] hover:bg-[#374151]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white">{robot.name}</span>
                    <span className={`inline-block w-2 h-2 rounded-full ${
                      robot.status === 'active' ? 'bg-[#00FF7F]' :
                      robot.status === 'charging' ? 'bg-[#FFD166]' : 'bg-red-500'
                    }`}></span>
                  </div>
                  <div className="text-sm text-gray-400">
                    <div className="flex justify-between mb-1">
                      <span>电量: {robot.battery}%</span>
                      <span className={`text-xs ${
                        robot.status === 'active' ? 'text-[#00FF7F]' :
                        robot.status === 'charging' ? 'text-[#FFD166]' : 'text-red-500'
                      }`}>
                        {robot.status === 'active' ? '工作中' :
                         robot.status === 'charging' ? '充电中' : '离线'}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1 mb-2">
                      <div 
                        className={`h-1 rounded-full ${
                          robot.battery > 50 ? 'bg-[#00FF7F]' :
                          robot.battery > 20 ? 'bg-[#FFD166]' : 'bg-red-500'
                        }`}
                        style={{ width: `${robot.battery}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      位置: {robot.location}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20 flex flex-col h-full">
          <h3 className="text-lg font-semibold text-white mb-4">实时视频监控</h3>
          <div className="flex-1 flex items-center justify-center">
            <SRSVideoPlayer 
              robotId={selectedRobot}
              className="w-full h-full"
            />
          </div>
          
          <div className="mt-4 space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex space-x-2">
                <button 
                  onClick={toggleFullscreen}
                  className="px-3 py-1 bg-[#2A3441] text-gray-300 rounded text-sm hover:bg-[#374151] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className={`${isFullscreen ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'} mr-1`}></i>
                  {isFullscreen ? '退出全屏' : '全屏'}
                </button>
              </div>
              <div className="text-sm text-gray-400">
                信号强度: 95% | 延迟: 20ms
              </div>
            </div>
            
          </div>
        </div>
      </div>

      <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">巡检日志</h3>
          <div className="flex items-center space-x-3">
            <label className="text-sm text-gray-400">选择日期:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-[#2A3441] text-white text-sm rounded px-3 py-2 border border-gray-600 cursor-pointer"
            />
          </div>
        </div>
        
        <div className="bg-[#0F1C2D] rounded-lg border border-[#FF6B35]/10 overflow-hidden">
          {/* 图片展示区域 */}
          <div className="relative h-80">
            {inspectionImages.length > 0 && (
              <>
                <img 
                  src={inspectionImages[currentImageIndex].url} 
                  alt={inspectionImages[currentImageIndex].description}
                  className="w-full h-full object-cover"
                />
                
                {/* 图片信息覆盖层 */}
                <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg">
                  <div className="text-white text-sm font-medium mb-1">
                    {inspectionImages[currentImageIndex].description}
                  </div>
                  <div className="space-y-1 text-xs text-gray-300">
                    <div>位置: {inspectionImages[currentImageIndex].location}</div>
                    <div>时间: {selectedDate} {inspectionImages[currentImageIndex].time}</div>
                    <div>图片: {currentImageIndex + 1} / {inspectionImages.length}</div>
                  </div>
                </div>
                
                {/* 导航按钮 */}
                <button 
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors"
                  disabled={inspectionImages.length <= 1}
                >
                  <i className="ri-arrow-left-line text-lg"></i>
                </button>
                
                <button 
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors"
                  disabled={inspectionImages.length <= 1}
                >
                  <i className="ri-arrow-right-line text-lg"></i>
                </button>
                
                {/* 操作工具栏 */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  <button className="px-3 py-2 bg-[#FF6B35] hover:bg-[#FF6B35]/80 text-white rounded-lg text-sm font-medium transition-colors">
                    <i className="ri-download-line mr-1"></i>
                    下载
                  </button>
                  <button className="px-3 py-2 bg-[#2A3441] hover:bg-[#374151] text-gray-300 rounded-lg text-sm font-medium transition-colors">
                    <i className="ri-fullscreen-line mr-1"></i>
                    放大
                  </button>
                </div>
                
                {/* 巡检状态指示 */}
                <div className="absolute top-4 right-4 bg-black/60 rounded-lg p-3">
                  <div className="text-[#00FF7F] text-sm mb-1">
                    <i className="ri-camera-line mr-1"></i>
                    巡检完成
                  </div>
                  <div className="text-white text-xs">共 {inspectionImages.length} 张图片</div>
                </div>
              </>
            )}
            
            {/* 空状态 */}
            {inspectionImages.length === 0 && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-gray-400">
                  <i className="ri-image-line text-4xl mb-2"></i>
                  <div className="text-sm">该日期暂无巡检图片</div>
                </div>
              </div>
            )}
          </div>
          
          {/* 图片缩略图列表 */}
          <div className="p-4 border-t border-[#FF6B35]/10">
            <div className="flex space-x-3 overflow-x-auto">
              {inspectionImages.map((image, index) => (
                <div
                  key={image.id}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex 
                      ? 'border-[#FF6B35] shadow-lg' 
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <img
                    src={image.url}
                    alt={image.description}
                    className="w-20 h-16 object-cover"
                  />
                  <div className="p-2 bg-[#2A3441]">
                    <div className="text-xs text-white font-medium truncate" style={{ maxWidth: '80px' }}>
                      {image.location}
                    </div>
                    <div className="text-xs text-gray-400">
                      {image.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 巡检统计信息 */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#2A3441] p-6 rounded-lg">
            <h4 className="text-sm font-medium text-gray-300 mb-4">巡检概况</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">巡检日期:</span>
                <span className="text-white font-medium">{selectedDate}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">拍摄数量:</span>
                <span className="text-[#00FF7F] font-medium">{inspectionImages.length} 张</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">巡检里程:</span>
                <span className="text-white font-medium">K125+200 - K125+450</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">耗时:</span>
                <span className="text-white font-medium">2小时30分钟</span>
              </div>
            </div>
          </div>
          <div className="bg-[#2A3441] p-6 rounded-lg">
            <h4 className="text-sm font-medium text-gray-300 mb-4">检测结果</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">正常区域:</span>
                <span className="text-[#00FF7F] font-medium">5 处</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">异常点:</span>
                <span className="text-[#FF6B35] font-medium">1 处</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">完成度:</span>
                <span className="text-[#FFD166] font-medium">100%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">数据质量:</span>
                <span className="text-[#00FF7F] font-medium">优秀</span>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
        <h3 className="text-lg font-semibold text-white mb-4">控制面板</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-3">控制模式</h4>
            <div className="flex space-x-2">
              <button
                onClick={() => setControlMode('auto')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  controlMode === 'auto'
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-[#2A3441] text-gray-300 hover:bg-[#374151]'
                }`}
              >
                自主模式
              </button>
              <button
                onClick={() => setControlMode('manual')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  controlMode === 'manual'
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-[#2A3441] text-gray-300 hover:bg-[#374151]'
                }`}
              >
                手动控制
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-3">运动控制</h4>
            <div className="grid grid-cols-3 gap-2">
              <div></div>
              <button className="w-10 h-10 bg-[#2A3441] rounded-lg flex items-center justify-center hover:bg-[#374151] transition-colors cursor-pointer">
                <i className="ri-arrow-up-line text-white"></i>
              </button>
              <div></div>
              <button className="w-10 h-10 bg-[#2A3441] rounded-lg flex items-center justify-center hover:bg-[#374151] transition-colors cursor-pointer">
                <i className="ri-arrow-left-line text-white"></i>
              </button>
              <button className="w-10 h-10 bg-[#FF6B35] rounded-lg flex items-center justify-center hover:bg-[#FF6B35]/80 transition-colors cursor-pointer">
                <i className="ri-stop-line text-white"></i>
              </button>
              <button className="w-10 h-10 bg-[#2A3441] rounded-lg flex items-center justify-center hover:bg-[#374151] transition-colors cursor-pointer">
                <i className="ri-arrow-right-line text-white"></i>
              </button>
              <div></div>
              <button className="w-10 h-10 bg-[#2A3441] rounded-lg flex items-center justify-center hover:bg-[#374151] transition-colors cursor-pointer">
                <i className="ri-arrow-down-line text-white"></i>
              </button>
              <div></div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-300 mb-3">传感器状态</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">激光雷达</span>
                <span className="text-[#00FF7F] text-sm">正常</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">IMU传感器</span>
                <span className="text-[#00FF7F] text-sm">正常</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">温度传感器</span>
                <span className="text-[#FFD166] text-sm">26°C</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">湿度传感器</span>
                <span className="text-[#FFD166] text-sm">65%</span>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      </div>
    </div>
  );
}
