'use client';

import { useEffect, useRef, useState } from 'react';

interface VideoPlayerProps {
  robotId: string;
  className?: string;
  onFullscreen?: () => void;
  isFullscreen?: boolean;
  httpStreamUrl: string;
}

function VideoPlayer({ 
  robotId, 
  className = '', 
  onFullscreen, 
  isFullscreen = false,
  httpStreamUrl 
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [streamStatus, setStreamStatus] = useState({
    isConnected: false,
    isPlaying: false,
    error: null as string | null,
    fps: 0,
    resolution: '1280x720',
    latency: 0
  });

  // HTTP视频流初始化
  const initHttpVideoStream = () => {
    if (!videoRef.current || !httpStreamUrl) return;

    try {
      console.log('[前端] 初始化HTTP视频流:', httpStreamUrl);
      
      // 设置视频元素属性
      videoRef.current.src = httpStreamUrl;
      videoRef.current.controls = true;
      videoRef.current.autoplay = true;
      videoRef.current.muted = true; // 避免自动播放被阻止
      videoRef.current.playsInline = true;
      videoRef.current.load();
      
      videoRef.current.onloadstart = () => {
        console.log('[前端] HTTP视频流开始加载');
        setStreamStatus(prev => ({ ...prev, isConnected: true, error: null }));
      };

      videoRef.current.oncanplay = () => {
        console.log('[前端] HTTP视频流可以播放');
        videoRef.current?.play().then(() => {
          console.log('[前端] HTTP视频流播放成功');
          setStreamStatus(prev => ({ ...prev, isPlaying: true }));
        }).catch(error => {
          console.error('[前端] HTTP视频流播放失败:', error);
          setStreamStatus(prev => ({ ...prev, error: '播放失败: ' + error.message }));
        });
      };

      videoRef.current.onplay = () => {
        console.log('[前端] HTTP视频流开始播放');
        setStreamStatus(prev => ({ ...prev, isPlaying: true, error: null }));
      };

      videoRef.current.onpause = () => {
        console.log('[前端] HTTP视频流暂停');
        setStreamStatus(prev => ({ ...prev, isPlaying: false }));
      };

      videoRef.current.onerror = (error) => {
        console.error('[前端] HTTP视频流错误:', error);
        const videoError = videoRef.current?.error;
        let errorMessage = '视频流加载失败';
        
        if (videoError) {
          switch (videoError.code) {
            case MediaError.MEDIA_ERR_ABORTED:
              errorMessage = '视频加载被中止';
              break;
            case MediaError.MEDIA_ERR_NETWORK:
              errorMessage = '网络错误，无法加载视频';
              break;
            case MediaError.MEDIA_ERR_DECODE:
              errorMessage = '视频解码错误';
              break;
            case MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED:
              errorMessage = '不支持的视频格式';
              break;
            default:
              errorMessage = '未知视频错误';
          }
        }
        
        setStreamStatus(prev => ({ 
          ...prev, 
          isConnected: false, 
          isPlaying: false, 
          error: errorMessage 
        }));
      };

      videoRef.current.onended = () => {
        console.log('[前端] HTTP视频流结束');
        setStreamStatus(prev => ({ ...prev, isPlaying: false }));
      };

      videoRef.current.onwaiting = () => {
        console.log('[前端] HTTP视频流缓冲中...');
      };

      videoRef.current.onplaying = () => {
        console.log('[前端] HTTP视频流正在播放');
        setStreamStatus(prev => ({ ...prev, isPlaying: true, error: null }));
      };

    } catch (error) {
      console.error('[前端] HTTP视频流初始化失败:', error);
      setStreamStatus(prev => ({ ...prev, error: 'HTTP视频流不支持' }));
    }
  };



  // 初始化视频播放器
  useEffect(() => {
    if (httpStreamUrl) {
      initHttpVideoStream();
    }
  }, [httpStreamUrl]);

  // 渲染视频播放器或模拟画面
  const renderVideoContent = () => {
    // HTTP视频流
    if (streamStatus.isConnected || streamStatus.isPlaying) {
      return (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          playsInline
          controls={true}
        />
      );
    }

    // 显示模拟画面或连接状态
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-700/20 to-gray-900/40">
          {/* 隧道轮廓 */}
          <div className="absolute top-1/4 left-0 right-0 h-1/2 bg-gradient-to-r from-transparent via-gray-600/30 to-transparent rounded-full"></div>
          
          {/* 模拟灯光效果 */}
          <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
          
          {/* 模拟机器人视角 */}
          <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2">
            <div className="w-6 h-6 bg-[#FF6B35] rounded-full animate-bounce border-2 border-white shadow-lg"></div>
          </div>
          
          {/* 连接状态显示 */}
          {streamStatus.error && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 text-red-300 text-center">
                <i className="ri-error-warning-line text-2xl mb-2"></i>
                <div className="text-sm">{streamStatus.error}</div>
              </div>
            </div>
          )}
          
          {!streamStatus.isConnected && !streamStatus.error && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-yellow-500/20 border border-yellow-500 rounded-lg p-4 text-yellow-300 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-300 mx-auto mb-2"></div>
                <div className="text-sm">正在连接视频流...</div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className={`bg-[#0F1C2D] rounded-lg border border-[#FF6B35]/10 overflow-hidden ${className}`}>
      <div className="relative w-full h-full">
        {renderVideoContent()}
        
        {/* 画面信息叠加 */}
        <div className="absolute top-4 left-4 text-sm text-white bg-black/60 px-3 py-1 rounded">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              streamStatus.isConnected && streamStatus.isPlaying ? 'bg-red-500 animate-pulse' : 'bg-gray-500'
            }`}></div>
            <span>{streamStatus.isConnected && streamStatus.isPlaying ? 'LIVE' : 'OFFLINE'}</span>
          </div>
        </div>
        
        <div className="absolute top-4 right-4 text-sm text-white bg-black/60 px-3 py-1 rounded">
          {streamStatus.resolution}@{streamStatus.fps}fps
        </div>
        
        <div className="absolute bottom-4 left-4 text-sm text-white bg-black/60 px-3 py-1 rounded">
          机械狗#{robotId} - 前置摄像头
        </div>
        
        {streamStatus.isConnected && (
          <div className="absolute bottom-4 right-4 text-sm text-white bg-black/60 px-3 py-1 rounded">
            延迟: {streamStatus.latency}ms
          </div>
        )}
        
        {/* 全屏按钮 */}
        {onFullscreen && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onFullscreen();
            }}
            className="absolute bottom-4 right-20 p-2 bg-black/60 text-white rounded hover:bg-black/80 transition-colors"
          >
            <i className={`${isFullscreen ? 'ri-fullscreen-exit-line' : 'ri-fullscreen-line'}`}></i>
          </button>
        )}
      </div>
    </div>
  );
}

export default VideoPlayer;
