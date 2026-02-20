import { createSlice } from '@reduxjs/toolkit';

const messageSlice = createSlice({
  name: 'message',
  initialState: [], // 使用陣列可以同時顯示多條訊息
  reducers: {
    // 建立訊息：傳入 { success: true/false, message: '文字' }
    createMessage(state, action) {
      const { success, message } = action.payload;
      const id = Date.now(); // 用時間戳記當作唯一 ID
      state.push({
        id,
        type: success ? 'success' : 'danger', // 成功綠色，失敗紅色
        title: success ? '成功' : '失敗',
        text: message,
      });
    },
    // 刪除訊息：根據 ID 移除
    removeMessage(state, action) {
      const index = state.findIndex((item) => item.id === action.payload);
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
  },
});

export const { createMessage, removeMessage } = messageSlice.actions;
export default messageSlice.reducer;
