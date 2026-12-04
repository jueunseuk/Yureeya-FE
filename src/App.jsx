import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { RecoilRoot, useRecoilValue } from 'recoil';
import { RouterProvider } from 'react-router-dom';
import { RouterObject } from './RouterList';
import { authState } from '@/recoil/atom';
import { useRefreshUserInfo } from '@/hooks/localStorage';
import { ContentState } from '@/common/basic/contentStyles';
import '@/styles/index.css';

const AuthInitializer = () => {
  const { status } = useRecoilValue(authState);
  const refreshUserInfo = useRefreshUserInfo();

  useEffect(() => {
    if (status === 'INITIALIZING') refreshUserInfo().catch(() => {});
  }, [status, refreshUserInfo]);

  return status === 'INITIALIZING'
    ? <ContentState role="status">로그인 상태를 확인하고 있어요.</ContentState>
    : <RouterProvider router={RouterObject} />;
};

const App = () => (
  <StrictMode>
    <RecoilRoot>
      <AuthInitializer />
    </RecoilRoot>
  </StrictMode>
);

createRoot(document.getElementById('root')).render(<App />);

export default App;
