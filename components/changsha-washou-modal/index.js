Component({
  properties: {
    visible: {
      type: Boolean,
      value: false,
      observer(show) {
        show ? this.enter() : this.leave();
      }
    },
    nickname: {
      type: String,
      value: "长沙瓦友"
    },
    nicknameNo: {
      type: String,
      value: "6789"
    },
    userId: {
      type: String,
      value: "Quest ID 66652177"
    },
    buttonText: {
      type: String,
      value: "进入瓦友社"
    },
    closeOnMask: {
      type: Boolean,
      value: true
    }
  },

  data: {
    mounted: false,
    maskClass: "",
    sheetClass: ""
  },

  lifetimes: {
    attached() {
      if (this.properties.visible) {
        this.enter();
      }
    },

    detached() {
      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);
    }
  },

  methods: {
    enter() {
      if (this.data.mounted && this.data.sheetClass === "changsha-washou-modal__sheet--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        sheetClass: ""
      });

      // 延迟一帧后再挂载动效类，确保底部弹层可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "changsha-washou-modal__mask--enter",
          sheetClass: "changsha-washou-modal__sheet--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "changsha-washou-modal__mask--leave",
        sheetClass: "changsha-washou-modal__sheet--leave"
      });

      this._leaveTimer = setTimeout(() => {
        this.setData({
          mounted: false,
          maskClass: "",
          sheetClass: ""
        });
      }, 240);
    },

    handleMaskTap() {
      if (this.properties.closeOnMask) {
        this.requestClose();
      }
    },

    handleSheetTap() {
      // 阻止点击弹层内容时冒泡到遮罩，避免查看身份信息时误关闭。
    },

    handleEnterTap() {
      this.triggerEvent("enter", {
        nickname: `${this.properties.nickname}${this.properties.nicknameNo}`,
        userId: this.properties.userId
      });
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
