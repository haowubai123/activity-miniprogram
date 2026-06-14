Component({
  properties: {
    visible: {
      type: Boolean,
      value: false,
      observer(show) {
        show ? this.enter() : this.leave();
      }
    },
    title: {
      type: String,
      value: "选择平台"
    },
    selectedKey: {
      type: String,
      value: "wechat"
    },
    platforms: {
      type: Array,
      value: [
        {
          key: "qq",
          text: "QQ",
          icon: "qq"
        },
        {
          key: "wechat",
          text: "微信",
          icon: "wechat"
        }
      ]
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
      if (this.data.mounted && this.data.sheetClass === "platform-select-modal__sheet--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        sheetClass: ""
      });

      // 延迟一帧后再挂载动效类，确保底部弹层可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "platform-select-modal__mask--enter",
          sheetClass: "platform-select-modal__sheet--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "platform-select-modal__mask--leave",
        sheetClass: "platform-select-modal__sheet--leave"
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
      // 阻止点击弹层内容时冒泡到遮罩，避免选择平台时误关闭。
    },

    handlePlatformTap(event) {
      const { key } = event.currentTarget.dataset;
      const platform = this.properties.platforms.find((item) => item.key === key);

      this.triggerEvent("select", {
        key,
        platform
      });
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
