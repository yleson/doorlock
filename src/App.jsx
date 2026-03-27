import React, { useState } from 'react';

function App() {
  // 状态管理
  const [currentPage, setCurrentPage] = useState('password'); // main, password, users, userPassword, addGuest, editGuest, confirmDelete, settings
  const [lockStatus, setLockStatus] = useState('locked'); // locked, unlocked
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [password, setPassword] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [guestName, setGuestName] = useState('');
  const [userToDelete, setUserToDelete] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, name: '用户昵称', role: '家庭所有者', hasPassword: false, password: '' },
    { id: 2, name: '用户昵称', role: '管理员', hasPassword: false, password: '' },
    { id: 3, name: '用户昵称', role: '普通成员', hasPassword: false, password: '' }
  ]);
  const [guests, setGuests] = useState([
    { id: 1, name: '访客名称', hasPassword: false, password: '' }
  ]);

  // 显示Toast提示
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 2000);
  };

  // 模拟开锁/关锁操作
  const toggleLock = () => {
    if (isLoading) return;
    
    setIsLoading(true);
    
    // 模拟网络请求
    setTimeout(() => {
      const newStatus = lockStatus === 'locked' ? 'unlocked' : 'locked';
      setLockStatus(newStatus);
      showToast(newStatus === 'unlocked' ? '已打开' : '已关闭');
      setIsLoading(false);
    }, 1000);
  };

  // 处理密码设置
  const handlePasswordSubmit = () => {
    if (password.length < 4 || password.length > 8) {
      showToast('请输入4-8位密码');
      return;
    }
    showToast('密码设置成功');
    setCurrentPage('main');
  };

  // 处理用户密码设置
  const handleUserPasswordSubmit = () => {
    if (password.length < 4 || password.length > 8) {
      showToast('请输入4-8位密码');
      return;
    }
    
    if (selectedUser && selectedUser.type === 'user') {
      const updatedUsers = users.map(user => 
        user.id === selectedUser.id 
          ? { ...user, hasPassword: true, password } 
          : user
      );
      setUsers(updatedUsers);
    } else if (selectedUser) {
      const updatedGuests = guests.map(guest => 
        guest.id === selectedUser.id 
          ? { ...guest, hasPassword: true, password } 
          : guest
      );
      setGuests(updatedGuests);
    }
    
    showToast('密码设置成功');
    setCurrentPage('users');
  };

  // 添加访客
  const addGuest = () => {
    setCurrentPage('addGuest');
  };

  // 确认添加访客
  const confirmAddGuest = () => {
    if (!guestName.trim()) {
      showToast('请输入访客名称');
      return;
    }
    
    const newGuest = {
      id: guests.length + 1,
      name: guestName,
      hasPassword: password.length > 0,
      password: password
    };
    setGuests([...guests, newGuest]);
    showToast('访客添加成功');
    setGuestName('');
    setPassword('');
    setCurrentPage('users');
  };

  // 删除访客
  const deleteGuest = (id) => {
    setUserToDelete(id);
    setCurrentPage('confirmDelete');
  };

  // 确认删除访客
  const confirmDeleteGuest = () => {
    const updatedGuests = guests.filter(guest => guest.id !== userToDelete);
    setGuests(updatedGuests);
    showToast('访客删除成功');
    setUserToDelete(null);
    setCurrentPage('users');
  };

  // 取消删除访客
  const cancelDeleteGuest = () => {
    setUserToDelete(null);
    setCurrentPage('users');
  };

  // 渲染主页面
  const renderMainPage = () => (
    <div className="main-page">
      <div 
        className={`lock-circle ${isLoading ? 'loading' : ''}`}
        onClick={toggleLock}
      >
        <div className="lock-icon">
          {lockStatus === 'locked' ? '🔒' : '🔓'}
        </div>
      </div>
      <div className="lock-status">
        {lockStatus === 'locked' ? '门锁已关闭' : '门锁已打开'}
      </div>
      
      <div className="action-buttons">
        <div 
          className="action-button"
          onClick={() => setCurrentPage('users')}
        >
          <span>管理用户</span>
          <span>›</span>
        </div>
      </div>
      
      <div className="battery-info">
        <div className="battery-icon">🔋</div>
        <span>电量: {batteryLevel}%</span>
      </div>
    </div>
  );

  // 渲染密码设置页面
  const renderPasswordPage = () => (
    <div className="password-setting">
      <div className="lock-diagram">
        <div className="keypad">
          <div className="keypad-row">
            <div className="keypad-button">1</div>
            <div className="keypad-button">2</div>
            <div className="keypad-button">3</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">4</div>
            <div className="keypad-button">5</div>
            <div className="keypad-button">6</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">7</div>
            <div className="keypad-button">8</div>
            <div className="keypad-button">9</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button"></div>
            <div className="keypad-button">0</div>
            <div className="keypad-button"></div>
          </div>
        </div>
      </div>
      
      <p className="password-hint">
        这个家庭的用户和访客可在数字键盘上输入密码来打开此门锁
      </p>
      
      <div className="password-input-container">
        <input
          type="password"
          className="password-input"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength={8}
        />
        <p className="password-hint">
          请输入4-8位密码，建议不要使用连续数字，生日等数字
        </p>
      </div>
      
      <div className="button-group">
        <button 
          className="secondary-button"
          onClick={() => setCurrentPage('main')}
        >
          跳过
        </button>
        <button 
          className="primary-button"
          onClick={handlePasswordSubmit}
        >
          确定
        </button>
      </div>
    </div>
  );

  // 渲染用户管理页面
  const renderUsersPage = () => (
    <div className="user-management">
      <div className="section">
        <h2 className="section-title">家庭成员</h2>
        <div className="user-list">
          {users.map(user => (
            <div 
              key={user.id} 
              className="user-item"
              onClick={() => {
                setSelectedUser({ id: user.id, type: 'user', name: user.name });
                setPassword(user.password || '');
                setCurrentPage('userPassword');
              }}
            >
              <div className="user-info">
                <div className="user-name">{user.name}</div>
                <div className="user-role">{user.role}</div>
              </div>
              <div className="user-password-status">
                {user.hasPassword ? '已注册密码' : '未注册密码'}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="section">
        <h2 className="section-title">访客</h2>
        <div className="user-list">
          {guests.map(guest => (
            <div key={guest.id} className="user-item">
              <div 
                style={{ flex: 1, cursor: 'pointer' }}
                onClick={() => {
                  setSelectedUser({ id: guest.id, type: 'guest', name: guest.name });
                  setGuestName(guest.name);
                  setCurrentPage('editGuest');
                }}
              >
                <div className="user-info">
                  <div className="user-name">{guest.name}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="user-password-status">
                  {guest.hasPassword ? '已注册密码' : '未注册密码'}
                </div>
                <button 
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#ff4d4f', 
                    cursor: 'pointer',
                    fontSize: '18px'
                  }}
                  onClick={() => deleteGuest(guest.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          <div 
            className="add-guest-button"
            onClick={addGuest}
          >
            <span>+</span>
            <span>添加访客</span>
          </div>
        </div>
      </div>
    </div>
  );

  // 渲染用户密码设置页面
  const renderUserPasswordPage = () => (
    <div className="password-setting">
      <div className="lock-diagram">
        <div className="keypad">
          <div className="keypad-row">
            <div className="keypad-button">1</div>
            <div className="keypad-button">2</div>
            <div className="keypad-button">3</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">4</div>
            <div className="keypad-button">5</div>
            <div className="keypad-button">6</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">7</div>
            <div className="keypad-button">8</div>
            <div className="keypad-button">9</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button"></div>
            <div className="keypad-button">0</div>
            <div className="keypad-button"></div>
          </div>
        </div>
      </div>
      
      <p className="password-hint">
        设置开锁密码
      </p>
      
      <div className="password-input-container">
        <input
          type="password"
          className="password-input"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength={8}
        />
        <p className="password-hint">
          请输入4-8位密码，建议不要使用连续数字，生日等数字
        </p>
      </div>
      
      <div className="button-group">
        <button 
          className="secondary-button"
          onClick={() => setCurrentPage('users')}
        >
          取消
        </button>
        <button 
          className="primary-button"
          onClick={handleUserPasswordSubmit}
        >
          确定
        </button>
      </div>
    </div>
  );

  // 渲染添加访客页面
  const renderAddGuestPage = () => (
    <div className="password-setting">
      <div className="lock-diagram">
        <div className="keypad">
          <div className="keypad-row">
            <div className="keypad-button">1</div>
            <div className="keypad-button">2</div>
            <div className="keypad-button">3</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">4</div>
            <div className="keypad-button">5</div>
            <div className="keypad-button">6</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button">7</div>
            <div className="keypad-button">8</div>
            <div className="keypad-button">9</div>
          </div>
          <div className="keypad-row">
            <div className="keypad-button"></div>
            <div className="keypad-button">0</div>
            <div className="keypad-button"></div>
          </div>
        </div>
      </div>
      
      <p className="password-hint">
        添加新访客
      </p>
      
      <div className="password-input-container">
        <input
          type="text"
          className="password-input"
          placeholder="访客名称"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
        />
        <input
          type="password"
          className="password-input"
          placeholder="密码 (可选)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          maxLength={8}
        />
        <p className="password-hint">
          请输入4-8位密码，建议不要使用连续数字，生日等数字
        </p>
      </div>
      
      <div className="button-group">
        <button 
          className="secondary-button"
          onClick={() => {
            setGuestName('');
            setPassword('');
            setCurrentPage('users');
          }}
        >
          取消
        </button>
        <button 
          className="primary-button"
          onClick={confirmAddGuest}
        >
          确定
        </button>
      </div>
    </div>
  );

  // 渲染编辑访客页面
  const renderEditGuestPage = () => {
    return (
      <div className="password-setting">
        <div className="lock-diagram">
          <div className="keypad">
            <div className="keypad-row">
              <div className="keypad-button">1</div>
              <div className="keypad-button">2</div>
              <div className="keypad-button">3</div>
            </div>
            <div className="keypad-row">
              <div className="keypad-button">4</div>
              <div className="keypad-button">5</div>
              <div className="keypad-button">6</div>
            </div>
            <div className="keypad-row">
              <div className="keypad-button">7</div>
              <div className="keypad-button">8</div>
              <div className="keypad-button">9</div>
            </div>
            <div className="keypad-row">
              <div className="keypad-button"></div>
              <div className="keypad-button">0</div>
              <div className="keypad-button"></div>
            </div>
          </div>
        </div>
        
        <p className="password-hint">
          编辑访客信息
        </p>
        
        <div className="password-input-container">
          <input
            type="text"
            className="password-input"
            placeholder="访客名称"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
          <div 
            className="action-button" 
            style={{ marginTop: '16px', cursor: 'pointer' }}
            onClick={() => {
              setPassword('');
              setCurrentPage('userPassword');
            }}
          >
            <span>编辑密码</span>
            <span>›</span>
          </div>
        </div>
        
        <div className="button-group">
          <button 
            className="secondary-button"
            onClick={() => {
              setGuestName('');
              setCurrentPage('users');
            }}
          >
            取消
          </button>
          <button 
            className="primary-button"
            onClick={() => {
              if (!guestName.trim()) {
                showToast('请输入访客名称');
                return;
              }
              const updatedGuests = guests.map(g => 
                g.id === selectedUser.id ? { ...g, name: guestName } : g
              );
              setGuests(updatedGuests);
              showToast('访客信息更新成功');
              setGuestName('');
              setCurrentPage('users');
            }}
          >
            保存
          </button>
        </div>
      </div>
    );
  };

  // 渲染删除确认页面
  const renderConfirmDeletePage = () => (
    <div className="password-setting">
      <div className="lock-diagram">
        <div style={{ fontSize: '48px' }}>⚠️</div>
      </div>
      
      <p className="password-hint">
        确定要删除该访客吗？
      </p>
      
      <div className="button-group">
        <button 
          className="secondary-button"
          onClick={cancelDeleteGuest}
        >
          取消
        </button>
        <button 
          className="primary-button"
          onClick={confirmDeleteGuest}
        >
          确定
        </button>
      </div>
    </div>
  );

  // 渲染设置页面
  const renderSettingsPage = () => (
    <div className="settings-page">
      <div className="settings-item">
        <span>设备名称</span>
        <div className="settings-item-right">
          <span>Zemismart Smart Roller Motor 1...</span>
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-item">
        <span>所属房间</span>
        <div className="settings-item-right">
          <span>一楼 厨房</span>
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-item">
        <span>更换图标</span>
        <div className="settings-item-right">
          <span>💡</span>
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-item">
        <span>设备信息</span>
        <div className="settings-item-right">
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-section-title">Matter生态</div>
      
      <div className="settings-item">
        <span>Matter配对码</span>
        <div className="settings-item-right">
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-item">
        <span>已同步平台</span>
        <div className="settings-item-right">
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-section-title">通用</div>
      
      <div className="settings-item">
        <span>关联的场景、自动化</span>
        <div className="settings-item-right">
          <span>0</span>
          <span>›</span>
        </div>
      </div>
      
      <div className="settings-item">
        <span>设备日志</span>
        <div className="settings-item-right">
          <span>›</span>
        </div>
      </div>
      
      <div className="delete-device">
        <button className="delete-device-button">删除设备</button>
      </div>
    </div>
  );

  // 渲染页面内容
  const renderContent = () => {
    switch (currentPage) {
      case 'main':
        return renderMainPage();
      case 'password':
        return renderPasswordPage();
      case 'users':
        return renderUsersPage();
      case 'userPassword':
        return renderUserPasswordPage();
      case 'addGuest':
        return renderAddGuestPage();
      case 'editGuest':
        return renderEditGuestPage();
      case 'confirmDelete':
        return renderConfirmDeletePage();
      case 'settings':
        return renderSettingsPage();
      default:
        return renderMainPage();
    }
  };

  return (
    <div className="app">
      {/* 头部 */}
      <div className="header">
        {currentPage !== 'main' && (
          <div className="header-left">
            <button 
              className="back-button"
              onClick={() => setCurrentPage('main')}
            >
              ‹
            </button>
          </div>
        )}
        <h1>
          {currentPage === 'main' ? '门锁' : 
           currentPage === 'password' ? '设置数字密码' :
           currentPage === 'settings' ? '设置' :
           currentPage === 'userPassword' ? '设置用户密码' :
           currentPage === 'addGuest' ? '添加访客' :
           currentPage === 'editGuest' ? '编辑访客' :
           currentPage === 'confirmDelete' ? '确认删除' : '管理用户'}
        </h1>
        {currentPage === 'main' && (
          <button 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#213547', 
              cursor: 'pointer',
              fontSize: '20px'
            }}
            onClick={() => setCurrentPage('settings')}
          >
            ⚙️
          </button>
        )}
      </div>
      
      {/* 内容区域 */}
      <div className="content">
        {renderContent()}
      </div>
      
      {/* Toast提示 */}
      {toastMessage && (
        <div className="toast">{toastMessage}</div>
      )}
    </div>
  );
}

export default App;