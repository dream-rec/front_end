
'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface DashboardMainProps {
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

export default function DashboardMain({ alertData, markAsRead, markAllAsRead, getUnreadCount }: DashboardMainProps) {
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [timeRange, setTimeRange] = useState('本周');

  const openModal = (modelType: string) => {
    setSelectedModel(modelType);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedModel(null);
    setIsModalOpen(false);
  };

  // API接口预留和交互逻辑
  const handleDownloadModel = async (modelType: string) => {
    try {
      // TODO: API接口 - 下载模型
      console.log('API调用: 下载模型', { modelType });
      alert(`正在下载${modelType}模型...`);
      // const response = await fetch('/api/dashboard/download-model', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ modelType, format: 'ply' })
      // });
    } catch (error) {
      console.error('下载模型失败:', error);
      alert('下载失败，请重试');
    }
  };

  // 生成不同时间范围的数据
  const generateDataByRange = (range: string) => {
    const data = [];
    const today = new Date();
    
    if (range === '本周') {
      // 最近一周的数据，每天一个数据点
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
        data.push({
          time: dateStr,
          excavation: 1.5 + Math.random() * 2,
          defects: Math.floor(2 + Math.random() * 8),
          safety: 95 + Math.random() * 5
        });
      }
    } else if (range === '本月') {
      // 最近一个月的数据，每两天一个数据点
      for (let i = 29; i >= 0; i -= 2) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
        data.push({
          time: dateStr,
          excavation: 1.5 + Math.random() * 2,
          defects: Math.floor(2 + Math.random() * 8),
          safety: 95 + Math.random() * 5
        });
      }
    } else if (range === '本季度') {
      // 最近三个月的数据，每周一个数据点
      for (let i = 12; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - (i * 7));
        const dateStr = `${date.getMonth() + 1}/${date.getDate()}`;
        data.push({
          time: dateStr,
          excavation: 1.5 + Math.random() * 2,
          defects: Math.floor(2 + Math.random() * 8),
          safety: 95 + Math.random() * 5
        });
      }
    }
    return data;
  };

  const [tunnelData, setTunnelData] = useState(generateDataByRange(timeRange));

  // 处理时间范围改变
  const handleTimeRangeChange = (newRange: string) => {
    setTimeRange(newRange);
    setTunnelData(generateDataByRange(newRange));
  };



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">工程监测总览</h2>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">机械狗#01</p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#00FF7F] rounded-full animate-pulse"></div>
                <p className="text-lg font-bold text-[#00FF7F]">在线</p>
              </div>
            </div>
            <div className="w-12 h-12 bg-[#00FF7F]/20 rounded-full flex items-center justify-center">
              <i className="ri-robot-line text-[#00FF7F] text-xl"></i>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-400">位置: <span className="text-white">隧道K125+300</span></span>
              <span className="text-gray-400">电量: <span className="text-[#00FF7F]">78%</span></span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-1">
              <div className="bg-[#00FF7F] h-1 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">超挖偏差(cm)</p>
              <p className="text-2xl font-bold text-[#FFD166]">2.3</p>
            </div>
            <div className="w-12 h-12 bg-[#FFD166]/20 rounded-full flex items-center justify-center">
              <i className="ri-ruler-2-line text-[#FFD166] text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <i className="ri-arrow-down-line text-[#FFD166] mr-1"></i>
            <span className="text-[#FFD166]">-5%</span>
            <span className="text-gray-400 ml-2">较昨日</span>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">缺陷检出</p>
              <p className="text-2xl font-bold text-[#FF6B35]">12</p>
            </div>
            <div className="w-12 h-12 bg-[#FF6B35]/20 rounded-full flex items-center justify-center">
              <i className="ri-bug-line text-[#FF6B35] text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <i className="ri-arrow-up-line text-[#FF6B35] mr-1"></i>
            <span className="text-[#FF6B35]">+3</span>
            <span className="text-gray-400 ml-2">新发现</span>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">安全得分</p>
              <p className="text-2xl font-bold text-[#00FF7F]">98</p>
            </div>
            <div className="w-12 h-12 bg-[#00FF7F]/20 rounded-full flex items-center justify-center">
              <i className="ri-shield-check-line text-[#00FF7F] text-xl"></i>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <i className="ri-arrow-up-line text-[#00FF7F] mr-1"></i>
            <span className="text-[#00FF7F]">+2</span>
            <span className="text-gray-400 ml-2">较昨日</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-96">
        <div className="lg:col-span-2 bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">监测数据趋势</h3>
            <select 
              value={timeRange}
              onChange={(e) => handleTimeRangeChange(e.target.value)}
              className="bg-[#2A3441] text-white text-sm rounded px-3 py-1 border border-gray-600 pr-8 cursor-pointer"
            >
              <option value="本周">本周</option>
              <option value="本月">本月</option>
              <option value="本季度">本季度</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tunnelData}>
                <defs>
                  <linearGradient id="colorExcavation" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFD166" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFD166" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorDefects" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B35" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF6B35" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="time" 
                  stroke="#9CA3AF" 
                  interval={0}
                  tick={{ fontSize: 12 }}
                  height={60}
                />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="excavation" 
                  stroke="#FFD166" 
                  fillOpacity={1} 
                  fill="url(#colorExcavation)" 
                  strokeWidth={2}
                  name="超挖偏差"
                />
                <Area 
                  type="monotone" 
                  dataKey="defects" 
                  stroke="#FF6B35" 
                  fillOpacity={1} 
                  fill="url(#colorDefects)"
                  strokeWidth={2}
                  name="缺陷数量"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <h3 className="text-lg font-semibold text-white">实时预警</h3>
              {getUnreadCount() > 0 && (
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-red-400 font-medium">{getUnreadCount()} 条未读</span>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-400">{alertData.length} 条</span>
              <button 
                onClick={markAllAsRead}
                className="px-2 py-1 bg-[#FF6B35] hover:bg-[#FF6B35]/80 text-white rounded text-xs transition-colors"
              >
                全部标记已读
              </button>
            </div>
          </div>
          <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
            {alertData.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-4 rounded-lg border transition-all cursor-pointer ${
                  alert.isRead 
                    ? 'bg-[#2A3441] border-gray-700/30 opacity-70' 
                    : 'bg-[#2A3441] border-red-500/30 hover:border-red-500/50'
                }`}
                onClick={() => markAsRead(alert.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        {!alert.isRead && (
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                        )}
                        <span className={`inline-block w-3 h-3 rounded-full ${
                          alert.level === 'high' ? 'bg-red-500' :
                          alert.level === 'medium' ? 'bg-[#FFD166]' : 'bg-[#00FF7F]'
                        }`}></span>
                        <span className="text-sm font-medium text-white">{alert.type}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          alert.level === 'high' ? 'bg-red-500/20 text-red-400' :
                          alert.level === 'medium' ? 'bg-[#FFD166]/20 text-[#FFD166]' : 'bg-[#00FF7F]/20 text-[#00FF7F]'
                        }`}>
                          {alert.level === 'high' ? '紧急' : alert.level === 'medium' ? '中等' : '一般'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{alert.time}</span>
                        {alert.isRead && (
                          <span className="text-xs text-green-400">已读</span>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 mb-2 leading-relaxed">{alert.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
        <h3 className="text-lg font-semibold text-white mb-4">隧道三维沙盘</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* 点云模型 */}
          <div className="bg-[#0F1C2D] rounded-lg border border-[#FF6B35]/10 overflow-hidden group hover:border-[#FF6B35]/30 transition-all duration-300">
            <div className="p-3 border-b border-[#FF6B35]/10">
              <h4 className="text-sm font-medium text-white flex items-center">
                <i className="ri-radar-line text-[#FF6B35] mr-2"></i>
                点云模型
              </h4>
            </div>
            <div className="relative h-64 cursor-pointer" onMouseEnter={() => {}} onMouseLeave={() => {}}>
              <img 
                src="/pointcloud-model.png" 
                alt="隧道点云模型" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-xs text-white">
                实时扫描
              </div>
              <button 
                onClick={() => openModal('pointcloud')}
                className="absolute bottom-2 right-2 w-8 h-8 bg-[#FF6B35] hover:bg-[#FF6B35]/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                title="放大查看"
              >
                <i className="ri-search-line text-sm"></i>
              </button>
            </div>
          </div>

          {/* 设计BIM模型 */}
          <div className="bg-[#0F1C2D] rounded-lg border border-[#FFD166]/10 overflow-hidden group hover:border-[#FFD166]/30 transition-all duration-300">
            <div className="p-3 border-b border-[#FFD166]/10">
              <h4 className="text-sm font-medium text-white flex items-center">
                <i className="ri-building-line text-[#FFD166] mr-2"></i>
                设计BIM模型
              </h4>
            </div>
            <div className="relative h-64 cursor-pointer">
              <img 
                src="/bim-model.jpg" 
                alt="隧道BIM设计模型" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 text-xs text-[#FFD166] bg-black/60 px-2 py-1 rounded">
                BIM设计模型
              </div>
              <div className="absolute bottom-2 left-2 text-xs text-[#FFD166] bg-black/60 px-2 py-1 rounded">
                标准断面设计 | φ12.5m
              </div>
              <button 
                onClick={() => openModal('bim')}
                className="absolute bottom-2 right-2 w-8 h-8 bg-[#FFD166] hover:bg-[#FFD166]/80 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                title="放大查看"
              >
                <i className="ri-search-line text-sm"></i>
              </button>
            </div>
          </div>

          {/* SfM图片重建实况模型 */}
          <div className="bg-[#0F1C2D] rounded-lg border border-[#00FF7F]/10 overflow-hidden group hover:border-[#00FF7F]/30 transition-all duration-300">
            <div className="p-3 border-b border-[#00FF7F]/10">
              <h4 className="text-sm font-medium text-white flex items-center">
                <i className="ri-camera-3-line text-[#00FF7F] mr-2"></i>
                SfM实况重建
              </h4>
            </div>
            <div className="relative h-64 cursor-pointer">
              <img 
                src="/sfm-reconstruction.png" 
                alt="隧道SfM重建模型" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded text-xs text-white">
                SfM重建完成
              </div>
              <div className="absolute top-2 right-2 text-xs text-[#00FF7F] bg-black/60 px-2 py-1 rounded">
                多视角重建
              </div>
              <div className="absolute bottom-2 left-2 right-12">
                <div className="text-xs text-[#00FF7F] mb-1 bg-black/60 px-2 py-1 rounded">
                  重建完成度: 100% | 点云密度: 高精度
                </div>
              </div>
              <button 
                onClick={() => openModal('sfm')}
                className="absolute bottom-2 right-2 w-8 h-8 bg-[#00FF7F] hover:bg-[#00FF7F]/80 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                title="放大查看"
              >
                <i className="ri-search-line text-sm"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <i className="ri-radar-line text-[#FF6B35] text-sm"></i>
              <div className="w-2 h-2 bg-[#FF6B35] rounded-full"></div>
              <span className="text-gray-400">点云数据</span>
            </div>
            <div className="flex items-center space-x-1">
              <i className="ri-building-line text-[#FFD166] text-sm"></i>
              <div className="w-2 h-2 bg-[#FFD166] rounded-full"></div>
              <span className="text-gray-400">BIM设计</span>
            </div>
            <div className="flex items-center space-x-1">
              <i className="ri-camera-3-line text-[#00FF7F] text-sm"></i>
              <div className="w-2 h-2 bg-[#00FF7F] rounded-full"></div>
              <span className="text-gray-400">SfM重建</span>
            </div>
          </div>

        </div>
      </div>

      {/* 模型放大弹窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* 高斯模糊背景 */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={closeModal}
          ></div>
          
          {/* 弹窗内容 */}
          <div className="relative bg-[#1A2332] rounded-xl border border-[#FF6B35]/30 shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
            {/* 弹窗头部 */}
            <div className="p-4 border-b border-[#FF6B35]/20 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white flex items-center">
                {selectedModel === 'pointcloud' && (
                  <>
                    <i className="ri-radar-line text-[#FF6B35] mr-3 text-2xl"></i>
                    隧道点云模型 - 详细视图
                  </>
                )}
                {selectedModel === 'bim' && (
                  <>
                    <i className="ri-building-line text-[#FFD166] mr-3 text-2xl"></i>
                    设计BIM模型 - 详细视图
                  </>
                )}
                {selectedModel === 'sfm' && (
                  <>
                    <i className="ri-camera-3-line text-[#00FF7F] mr-3 text-2xl"></i>
                    SfM实况重建 - 详细视图
                  </>
                )}
              </h3>
              <button 
                onClick={closeModal}
                className="w-8 h-8 bg-[#2A3441] hover:bg-[#374151] rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <i className="ri-close-line text-lg"></i>
              </button>
            </div>
            
            {/* 弹窗主体 */}
            <div className="p-6">
              <div className="relative bg-[#0F1C2D] rounded-lg overflow-hidden">
                <div className="relative h-[60vh]">
                  {selectedModel === 'pointcloud' && (
                    <>
                      <img 
                        src="/pointcloud-model.png" 
                        alt="隧道点云模型详细视图" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg">
                        <div className="text-white text-sm font-medium mb-1">点云数据详情</div>
                        <div className="space-y-1 text-xs text-gray-300">
                          <div>扫描时间: 2024-01-15 14:30:25</div>
                          <div>点云密度: 1000点/m²</div>
                          <div>扫描精度: ±0.5mm</div>
                          <div>数据大小: 2.3GB</div>
                        </div>
                      </div>
                    </>
                  )}
                  {selectedModel === 'bim' && (
                    <>
                      <img 
                        src="/bim-model.jpg" 
                        alt="隧道BIM设计模型详细视图" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg">
                        <div className="text-white text-sm font-medium mb-1">BIM模型详情</div>
                        <div className="space-y-1 text-xs text-gray-300">
                          <div>设计标准: 《铁路隧道设计规范》</div>
                          <div>隧道直径: φ12.5m</div>
                          <div>衬砌厚度: 350mm</div>
                          <div>设计等级: I级</div>
                        </div>
                      </div>
                    </>
                  )}
                  {selectedModel === 'sfm' && (
                    <>
                      <img 
                        src="/sfm-reconstruction.png" 
                        alt="隧道SfM重建模型详细视图" 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg">
                        <div className="text-white text-sm font-medium mb-1">SfM重建详情</div>
                        <div className="space-y-1 text-xs text-gray-300">
                          <div>重建完成度: 100%</div>
                          <div>图像数量: 1,247张</div>
                          <div>特征点数: 2,856,439个</div>
                          <div>处理时间: 4小时15分钟</div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {/* 操作工具栏 */}
                  <div className="absolute bottom-4 right-4 flex space-x-2">
                    <button 
                      onClick={() => handleDownloadModel(selectedModel || '')}
                      className="px-3 py-2 bg-[#FF6B35] hover:bg-[#FF6B35]/80 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      <i className="ri-download-line mr-1"></i>
                      下载模型
                    </button>
                  </div>
                </div>
              </div>
              
              {/* 额外信息 */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#2A3441] p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">基本信息</h4>
                  <div className="space-y-1 text-xs text-gray-400">
                    <div>项目: 某某隧道工程</div>
                    <div>里程: K125+300</div>
                    <div>更新时间: 1小时前</div>
                  </div>
                </div>
                <div className="bg-[#2A3441] p-4 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-300 mb-2">质量指标</h4>
                  <div className="space-y-1 text-xs text-gray-400">
                    <div>数据完整性: 99.8%</div>
                    <div>精度等级: 毫米级</div>
                    <div>置信度: 95.2%</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
