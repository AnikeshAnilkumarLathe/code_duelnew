import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';
import { DuelSession, DuelHeaderProps } from '@/interfaces/duel-interface';

const DuelHeader: React.FC<DuelHeaderProps> = ({
  duelSession,
  timeRemaining,
  onExitDuel,
  userProgress,
  opponentProgress,
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(timeRemaining ?? 1800);
  const [formattedTime, setFormattedTime] = useState('30:00');
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  useEffect(() => {
    if (typeof timeRemaining === 'number') {
      setTimeLeft(timeRemaining);
    }
  }, [timeRemaining]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    setFormattedTime(
      `${minutes.toString().padStart(2, '0')}:${seconds
        .toString()
        .padStart(2, '0')}`
    );
  }, [timeLeft]);

  const mockDuelSession: DuelSession = {
    id: 'duel_12345',
    opponent: {
      username: 'CodeMaster99',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      rank: 1250,
      status: 'active',
    },
    problem: {
      title: 'Two Sum',
      difficulty: 'Easy',
    },
    status: 'active',
    startTime: Date.now(),
    timeLimit: 1800,
  };

  const currentSession: DuelSession = duelSession ?? mockDuelSession;

  const getStatusColor = (status: DuelSession['opponent']['status']) => {
    switch (status) {
      case 'active':
        return 'text-success';
      case 'waiting':
        return 'text-warning';
      case 'disconnected':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getStatusIcon = (status: DuelSession['opponent']['status']) => {
    switch (status) {
      case 'active':
        return 'Zap';
      case 'waiting':
        return 'Clock';
      case 'disconnected':
        return 'WifiOff';
      default:
        return 'Circle';
    }
  };

  const getTimeColor = () => {
    if (timeLeft > 900) return 'text-success';
    if (timeLeft > 300) return 'text-warning';
    return 'text-error';
  };

  const handleExitClick = () => setShowExitConfirm(true);
  const handleCancelExit = () => setShowExitConfirm(false);
  const handleConfirmExit = () => {
    onExitDuel?.();
    setShowExitConfirm(false);
  };

  return (
    <>
      <div className="bg-surface border-b border-border">
        <div className="flex items-center justify-between h-16 px-4">

          {/* LEFT */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Icon name="Code" size={20} color="white" />
              </div>
              <span className="text-lg font-bold text-text-primary">Code Duel</span>
            </div>

            <div className="hidden sm:block w-px h-6 bg-border"></div>

            <div className="flex items-center space-x-2">
              <img
                src={currentSession.opponent.avatar}
                alt={currentSession.opponent.username}
                className="w-8 h-8 rounded-full"
              />
              <div className="hidden sm:block">
                <div className="flex items-center space-x-2">
                  <Icon name="Swords" size={14} className="text-accent" />
                  <span className="text-sm font-medium">
                    vs {currentSession.opponent.username}
                  </span>
                </div>
                <div className="text-xs text-text-secondary">
                  Rank #{currentSession.opponent.rank}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Icon
                name={getStatusIcon(currentSession.opponent.status)}
                size={16}
                className={`${getStatusColor(
                  currentSession.opponent.status
                )} animate-pulse`}
              />
              <span
                className={`text-sm font-medium ${getStatusColor(
                  currentSession.opponent.status
                )}`}
              >
                {currentSession.opponent.status}
              </span>
            </div>
          </div>

          {/* CENTER */}
          <div className="hidden md:block text-center">  
            <div className="text-lg font-medium">
              {currentSession.problem.title}
            </div>
            <div
              className={`text-base font-large ${
                currentSession.problem.difficulty === 'Easy'
                  ? 'text-success'
                  : currentSession.problem.difficulty === 'Medium'
                  ? 'text-warning'
                  : 'text-error'
              }`}
            >
              {currentSession.problem.difficulty}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex space-x-5 text-sm">
              <span>You: {userProgress ?? 0}%</span>
              <span>Opponent: {opponentProgress ?? 0}%</span>
            </div>

            <div className="flex items-center space-x-2 bg-muted px-3 py-1 rounded-md">
              <Icon name="Timer" size={16} className={getTimeColor()} />
              <span className={`text-lg font-mono font-bold ${getTimeColor()}`}>
                {formattedTime}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleExitClick}
              iconName="LogOut"
              iconPosition="left"
              className="text-error border-error hover:bg-error hover:text-error-foreground"
            >
              Exit
            </Button>
          </div>
        </div>
      </div>

      {/* EXIT MODAL */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-card p-6 rounded-lg max-w-md w-full">
            <h3 className="text-lg font-semibold mb-2">Exit Duel?</h3>
            <p className="text-sm mb-4">
              This will count as a forfeit.
            </p>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={handleCancelExit}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleConfirmExit}>
                Exit
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DuelHeader;
