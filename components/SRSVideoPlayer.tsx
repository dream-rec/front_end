'use client';

import VideoPlayer from './VideoPlayer';

interface SRSVideoPlayerProps {
  robotId?: string;
  className?: string;
  serverUrl?: string;
  port?: number;
}

export default function SRSVideoPlayer({ 
  robotId = 'robot-01', 
  className = '',
  serverUrl = 'http://120.26.130.216',
  port = 3002
}: SRSVideoPlayerProps) {
  // 构建SRS视频流URL
  const videoStreamUrl = `${serverUrl}:${port}/live/livestream.flv`;
  
  return (
    <div className={`bg-[#0F1C2D] rounded-lg border border-[#FF6B35]/10 overflow-hidden ${className}`}>
      <div className="p-4 border-b border-[#FF6B35]/10">
        <h3 className="text-lg font-semibold text-white mb-2">SRS视频流监控</h3>
        <div className="text-sm text-gray-400">
          <div>流媒体地址: {videoStreamUrl}</div>
          <div>机器人ID: {robotId}</div>
        </div>
      </div>
      
      <div className="p-4">
        <VideoPlayer 
          robotId={robotId}
          httpStreamUrl={videoStreamUrl}
          className="w-full h-96"
        />
      </div>
      
      <div className="p-4 border-t border-[#FF6B35]/10 bg-[#1A2332]/50">
        <div className="text-sm text-gray-400">
          <div className="mb-2">
            <strong className="text-white">使用说明:</strong>
          </div>
          <ul className="list-disc list-inside space-y-1">
            <li>确保SRS服务器运行在 {serverUrl}:{port}</li>
            <li>推流地址: rtmp://{serverUrl.replace('http://', '')}:1935/live/livestream</li>
            <li>播放地址: {videoStreamUrl}</li>
            <li>管理界面: {serverUrl}:8081</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
