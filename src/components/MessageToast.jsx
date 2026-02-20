import { useSelector, useDispatch } from 'react-redux';
import { removeMessage } from '../slice/messageSlice';
import { useEffect } from 'react';

function MessageToast() {
  const messages = useSelector((state) => state.message);
  const dispatch = useDispatch();

  // 自動消失功能：當有新訊息時，設定 3 秒後移除
  useEffect(() => {
    if (messages.length > 0) {
      const timer = setTimeout(() => {
        dispatch(removeMessage(messages[messages.length - 1].id));
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [messages, dispatch]);

  return (
    <div
      className="toast-container position-fixed top-0 end-0 p-3"
      style={{ zIndex: 2000 }}
    >
      {messages.map((msg) => (
        <div key={msg.id} className="toast show" role="alert">
          <div className={`toast-header text-white bg-${msg.type}`}>
            <strong className="me-auto">{msg.title}</strong>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => dispatch(removeMessage(msg.id))}
            ></button>
          </div>
          <div className="toast-body">{msg.text}</div>
        </div>
      ))}
    </div>
  );
}

export default MessageToast;
