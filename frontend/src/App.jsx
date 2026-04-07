import React, { useState } from 'react';
import AvatarCreator from './pages/AvatarCreator';
import Cosmos from './pages/Cosmos';

export default function App() {
  const [inCosmos, setInCosmos] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleJoin = (data) => {
    setUserData(data);
    setInCosmos(true);
  };

  const handleExit = () => {
    setInCosmos(false);
    setUserData(null);
  };

  return (
    <div className="w-full h-screen font-sans overflow-hidden">
      {!inCosmos ? (
        <AvatarCreator onJoin={handleJoin} />
      ) : (
        <Cosmos userData={userData} onExit={handleExit} />
      )}
    </div>
  );
}
