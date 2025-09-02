
'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ExcavationMonitoring() {
  const [selectedSection, setSelectedSection] = useState('K125+300');
  const [viewMode, setViewMode] = useState('3d');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPointInChart, setSelectedPointInChart] = useState<any>(null);

  const excavationData = [
    { position: 'K125+200', overExcavation: 2.1, underExcavation: 1.3, deviation: 0.8 },
    { position: 'K125+250', overExcavation: 3.2, underExcavation: 0.9, deviation: 2.3 },
    { position: 'K125+300', overExcavation: 2.8, underExcavation: 1.5, deviation: 1.3 },
    { position: 'K125+350', overExcavation: 1.9, underExcavation: 2.1, deviation: -0.2 },
    { position: 'K125+400', overExcavation: 2.5, underExcavation: 1.8, deviation: 0.7 },
    { position: 'K125+450', overExcavation: 3.1, underExcavation: 1.2, deviation: 1.9 },
  ];

  const sectionData = [
    { 
      section: 'K125+300', 
      status: 'warning', 
      maxDeviation: 2.3, 
      avgDeviation: 1.5, 
      riskLevel: 'medium',
      netDeviation: 1.3,
      overExcavationArea: 15.6,
      underExcavationArea: 8.2,
      overExcavationVolume: 4.2,
      underExcavationVolume: 2.1,
      qualityIndex: 85
    },
    { 
      section: 'K125+350', 
      status: 'normal', 
      maxDeviation: 1.2, 
      avgDeviation: 0.8, 
      riskLevel: 'low',
      netDeviation: 0.5,
      overExcavationArea: 8.3,
      underExcavationArea: 4.1,
      overExcavationVolume: 2.1,
      underExcavationVolume: 1.0,
      qualityIndex: 92
    },
    { 
      section: 'K125+400', 
      status: 'danger', 
      maxDeviation: 3.5, 
      avgDeviation: 2.1, 
      riskLevel: 'high',
      netDeviation: 2.8,
      overExcavationArea: 24.7,
      underExcavationArea: 12.3,
      overExcavationVolume: 7.8,
      underExcavationVolume: 3.9,
      qualityIndex: 72
    },
    { 
      section: 'K125+450', 
      status: 'normal', 
      maxDeviation: 1.8, 
      avgDeviation: 1.1, 
      riskLevel: 'low',
      netDeviation: 0.8,
      overExcavationArea: 11.2,
      underExcavationArea: 6.5,
      overExcavationVolume: 3.1,
      underExcavationVolume: 1.8,
      qualityIndex: 88
    },
  ];

  // 获取当前选中断面的数据
  const getCurrentSectionData = () => {
    return sectionData.find(section => section.section === selectedSection) || sectionData[0];
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // API接口预留和交互逻辑
  const handleSetThreshold = async () => {
    try {
      // TODO: API接口 - 设置预警阈值
      console.log('API调用: 设置预警阈值');
      const threshold = prompt('请设置预警阈值(cm):', '3.0');
      if (threshold) {
        alert(`预警阈值已设置为 ${threshold}cm`);
        // const response = await fetch('/api/excavation/threshold', {
        //   method: 'PUT',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ threshold: parseFloat(threshold) })
        // });
      }
    } catch (error) {
      console.error('设置阈值失败:', error);
      alert('设置失败，请重试');
    }
  };

  const handleToggleViewMode = () => {
    // TODO: API接口 - 切换视图模式
    const newMode = viewMode === '3d' ? '2d' : '3d';
    setViewMode(newMode);
    console.log('API调用: 切换视图模式', { mode: newMode });
    // 可能需要重新加载模型数据
  };

  const handleRefreshModel = async () => {
    try {
      // TODO: API接口 - 刷新模型数据
      console.log('API调用: 刷新点云模型');
      alert('正在刷新模型数据...');
      // const response = await fetch('/api/excavation/refresh-model', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ section: selectedSection })
      // });
    } catch (error) {
      console.error('刷新模型失败:', error);
      alert('刷新失败，请重试');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">超欠挖监测</h2>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">平均超挖</p>
              <p className="text-2xl font-bold text-[#FF6B35]">2.1cm</p>
            </div>
            <div className="w-12 h-12 bg-[#FF6B35]/20 rounded-full flex items-center justify-center">
              <i className="ri-arrow-up-line text-[#FF6B35] text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">平均欠挖</p>
              <p className="text-2xl font-bold text-[#FFD166]">1.4cm</p>
            </div>
            <div className="w-12 h-12 bg-[#FFD166]/20 rounded-full flex items-center justify-center">
              <i className="ri-arrow-down-line text-[#FFD166] text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">最大偏差</p>
              <p className="text-2xl font-bold text-red-500">3.5cm</p>
            </div>
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center">
              <i className="ri-error-warning-line text-red-500 text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">合格率</p>
              <p className="text-2xl font-bold text-[#00FF7F]">89%</p>
            </div>
            <div className="w-12 h-12 bg-[#00FF7F]/20 rounded-full flex items-center justify-center">
              <i className="ri-check-line text-[#00FF7F] text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-96">
        <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20 flex flex-col h-full">
          <h3 className="text-lg font-semibold text-white mb-4">断面列表</h3>
          <div className="flex-1 flex flex-col justify-start space-y-3 overflow-y-auto custom-scrollbar">
            {sectionData.map((section) => (
              <div
                key={section.section}
                onClick={() => setSelectedSection(section.section)}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedSection === section.section
                    ? 'bg-[#FF6B35]/20 border border-[#FF6B35]/30'
                    : 'bg-[#2A3441] hover:bg-[#374151]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{section.section}</span>
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    section.status === 'normal' ? 'bg-[#00FF7F]' :
                    section.status === 'warning' ? 'bg-[#FFD166]' : 'bg-red-500'
                  }`}></span>
                </div>
                <div className="text-sm text-gray-400">
                  <div className="flex justify-between">
                    <span>最大偏差: {section.maxDeviation}cm</span>
                    <span className={`${
                      section.riskLevel === 'low' ? 'text-[#00FF7F]' :
                      section.riskLevel === 'medium' ? 'text-[#FFD166]' : 'text-red-500'
                    }`}>
                      {section.riskLevel === 'low' ? '低风险' :
                       section.riskLevel === 'medium' ? '中风险' : '高风险'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* 当前断面偏差数据 */}
          <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
            <h3 className="text-lg font-semibold text-white mb-4">当前断面偏差数据 - {selectedSection}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 净偏差 */}
              <div className="bg-[#2A3441] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-300">净偏差</h4>
                  <i className="ri-ruler-line text-[#00FF7F] text-lg"></i>
                </div>
                <div className="text-2xl font-bold text-[#00FF7F] mb-2">
                  {getCurrentSectionData().netDeviation}cm
                </div>
                <div className="text-xs text-gray-400">
                  标准范围: ±2.0cm
                </div>
                <div className="mt-3 w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-[#00FF7F] h-2 rounded-full" 
                    style={{ width: `${Math.min((Math.abs(getCurrentSectionData().netDeviation) / 3.0) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* 超挖面积和体积 */}
              <div className="bg-[#2A3441] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-300">超挖统计</h4>
                  <i className="ri-focus-3-line text-[#FF6B35] text-lg"></i>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">面积:</span>
                      <span className="text-[#FF6B35] font-medium">{getCurrentSectionData().overExcavationArea}m²</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">体积:</span>
                      <span className="text-[#FF6B35] font-medium">{getCurrentSectionData().overExcavationVolume}m³</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  超出设计标准区域
                </div>
              </div>

              {/* 欠挖面积和体积 */}
              <div className="bg-[#2A3441] p-4 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-medium text-gray-300">欠挖统计</h4>
                  <i className="ri-subtract-line text-[#FFD166] text-lg"></i>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">面积:</span>
                      <span className="text-[#FFD166] font-medium">{getCurrentSectionData().underExcavationArea}m²</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">体积:</span>
                      <span className="text-[#FFD166] font-medium">{getCurrentSectionData().underExcavationVolume}m³</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-400">
                  未达设计标准区域
                </div>
              </div>
            </div>

            {/* 质量指数 */}
            <div className="mt-6">
              <div className="bg-[#2A3441] p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-gray-300">断面质量评估</h4>
                  <i className="ri-medal-line text-[#FFD166] text-xl"></i>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-[#FFD166] mb-2">
                      {getCurrentSectionData().qualityIndex}
                    </div>
                    <div className="text-sm text-gray-400 mb-1">综合质量指数</div>
                    <div className={`text-lg font-medium ${
                      getCurrentSectionData().qualityIndex >= 90 ? 'text-[#00FF7F]' :
                      getCurrentSectionData().qualityIndex >= 80 ? 'text-[#FFD166]' : 'text-[#FF6B35]'
                    }`}>
                      {getCurrentSectionData().qualityIndex >= 90 ? '优秀' :
                       getCurrentSectionData().qualityIndex >= 80 ? '良好' : '需改进'}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-3">质量评估详情</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">几何精度:</span>
                        <span className="text-[#00FF7F]">95%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">表面平整度:</span>
                        <span className="text-[#FFD166]">88%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">结构完整性:</span>
                        <span className="text-[#00FF7F]">92%</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-3">质量进度</div>
                    <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
                      <div 
                        className={`h-3 rounded-full ${
                          getCurrentSectionData().qualityIndex >= 90 ? 'bg-[#00FF7F]' :
                          getCurrentSectionData().qualityIndex >= 80 ? 'bg-[#FFD166]' : 'bg-[#FF6B35]'
                        }`}
                        style={{ width: `${getCurrentSectionData().qualityIndex}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-400 text-center">
                      {getCurrentSectionData().qualityIndex}% 完成度
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
            <h3 className="text-lg font-semibold text-white mb-4">偏差趋势分析</h3>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={excavationData}
                  onMouseMove={(e: any) => {
                    if (e && e.activePayload && e.activePayload.length > 0) {
                      setSelectedPointInChart(e.activePayload[0].payload);
                    }
                  }}
                  onMouseLeave={() => setSelectedPointInChart(null)}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="position" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                    cursor={{ stroke: selectedSection === 'K125+300' ? '#FF6B35' : '#374151', strokeWidth: 2 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="overExcavation" 
                    stroke="#FF6B35" 
                    strokeWidth={2}
                    name="超挖"
                    dot={{ fill: '#FF6B35', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#FF6B35', strokeWidth: 2, fill: '#FF6B35' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="underExcavation" 
                    stroke="#FFD166" 
                    strokeWidth={2}
                    name="欠挖"
                    dot={{ fill: '#FFD166', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#FFD166', strokeWidth: 2, fill: '#FFD166' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="deviation" 
                    stroke="#00FF7F" 
                    strokeWidth={2}
                    name="净偏差"
                    dot={{ fill: '#00FF7F', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#00FF7F', strokeWidth: 2, fill: '#00FF7F' }}
                  />
                </LineChart>
              </ResponsiveContainer>
              
              {/* 自定义悬浮数据框 */}
              {selectedPointInChart && (
                <div className="absolute top-4 right-4 bg-[#1F2937] border border-[#374151] rounded-lg p-3 shadow-lg z-10">
                  <div className="text-white text-sm font-medium mb-2">
                    {selectedPointInChart.position}
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">超挖:</span>
                      <span className="text-[#FF6B35] font-medium">{selectedPointInChart.overExcavation}cm</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">欠挖:</span>
                      <span className="text-[#FFD166] font-medium">{selectedPointInChart.underExcavation}cm</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">净偏差:</span>
                      <span className="text-[#00FF7F] font-medium">{selectedPointInChart.deviation}cm</span>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-600">
                    <button 
                      onClick={() => setSelectedSection(selectedPointInChart.position)}
                      className="text-xs text-[#FF6B35] hover:text-[#FF6B35]/80 transition-colors"
                    >
                      切换至此断面 →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 三维点云模型 - 独占一行 */}
      <div className="bg-[#1A2332] p-6 rounded-xl border border-[#FF6B35]/20">
        <h3 className="text-lg font-semibold text-white mb-4">三维点云模型 - {selectedSection}</h3>
        <div className="bg-[#0F1C2D] rounded-lg border border-[#FF6B35]/10 overflow-hidden group hover:border-[#FF6B35]/30 transition-all duration-300">
          <div className="relative h-96 cursor-pointer">
            <img 
              src="/excavation-pointcloud.png" 
              alt={`隧道点云模型 - ${selectedSection}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* 当前断面信息 */}
            <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg">
              <div className="text-white text-sm font-medium mb-1">
                当前断面: {selectedSection}
              </div>
              <div className="space-y-1 text-xs text-gray-300">
                <div>净偏差: {getCurrentSectionData().netDeviation}cm</div>
                <div>质量指数: {getCurrentSectionData().qualityIndex}</div>
                <div>风险等级: {getCurrentSectionData().riskLevel === 'low' ? '低风险' :
                                getCurrentSectionData().riskLevel === 'medium' ? '中风险' : '高风险'}</div>
              </div>
            </div>
            
            {/* 放大按钮 */}
            <button 
              onClick={openModal}
              className="absolute bottom-4 right-4 w-12 h-12 bg-[#FF6B35] hover:bg-[#FF6B35]/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg"
              title="放大查看点云模型"
            >
              <i className="ri-search-line text-lg"></i>
            </button>
            
            {/* 图例 */}
            <div className="absolute bottom-4 left-4 flex space-x-3">
              <div className="flex items-center space-x-1 text-xs bg-black/60 px-2 py-1 rounded">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-white">超挖区域</span>
              </div>
              <div className="flex items-center space-x-1 text-xs bg-black/60 px-2 py-1 rounded">
                <div className="w-2 h-2 bg-[#FFD166] rounded-full"></div>
                <span className="text-white">欠挖区域</span>
              </div>
              <div className="flex items-center space-x-1 text-xs bg-black/60 px-2 py-1 rounded">
                <div className="w-2 h-2 bg-[#00FF7F] rounded-full"></div>
                <span className="text-white">正常区域</span>
              </div>
            </div>
            
            {/* 工具栏 */}
            <div className="absolute top-4 right-4 flex space-x-2">
              <button 
                onClick={handleRefreshModel}
                className="px-3 py-2 bg-black/60 hover:bg-black/80 text-white text-sm rounded transition-colors"
              >
                <i className="ri-refresh-line mr-1"></i>
                刷新
              </button>
              <button 
                onClick={() => alert('设置功能正在开发中...')}
                className="px-3 py-2 bg-black/60 hover:bg-black/80 text-white text-sm rounded transition-colors"
              >
                <i className="ri-settings-3-line mr-1"></i>
                设置
              </button>
            </div>
            
            {/* 模型加载状态 */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-[#FF6B35]/20 rounded-full p-4">
                <i className="ri-3d-view-line text-[#FF6B35] text-2xl"></i>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 点云模型放大弹窗 */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* 高斯模糊背景 */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={closeModal}
          ></div>
          
          {/* 弹窗内容 */}
          <div className="relative bg-[#1A2332] rounded-xl border border-[#FF6B35]/30 shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
            {/* 弹窗头部 */}
            <div className="p-4 border-b border-[#FF6B35]/20 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white flex items-center">
                <i className="ri-3d-view-line text-[#FF6B35] mr-3 text-2xl"></i>
                三维点云模型详细视图 - {selectedSection}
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
                <div className="relative h-[70vh]">
                  <img 
                    src="/excavation-pointcloud.png" 
                    alt={`隧道点云模型详细视图 - ${selectedSection}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* 详细信息面板 */}
                  <div className="absolute top-4 left-4 bg-black/70 px-4 py-3 rounded-lg">
                    <div className="text-white text-sm font-medium mb-2">详细断面数据</div>
                    <div className="space-y-1 text-xs text-gray-300">
                      <div>断面位置: {selectedSection}</div>
                      <div>扫描时间: 2024-01-15 14:30:25</div>
                      <div>净偏差: {getCurrentSectionData().netDeviation}cm</div>
                      <div>最大偏差: {getCurrentSectionData().maxDeviation}cm</div>
                      <div>超挖面积: {getCurrentSectionData().overExcavationArea}m²</div>
                      <div>欠挖面积: {getCurrentSectionData().underExcavationArea}m²</div>
                      <div>质量指数: {getCurrentSectionData().qualityIndex}</div>
                    </div>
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
