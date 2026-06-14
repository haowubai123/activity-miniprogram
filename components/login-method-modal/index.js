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
      value: "请选择登录方式"
    },
    selectedKey: {
      type: String,
      value: "role"
    },
    options: {
      type: Array,
      value: [
        {
          key: "role",
          text: "游戏角色登录",
          icon: "role"
        },
        {
          key: "guest",
          text: "游客模式",
          icon: "guest"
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
      if (this.data.mounted && this.data.sheetClass === "login-method-modal__sheet--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        sheetClass: ""
      });

      // 延迟一帧后再挂载动效类，确保底部弹层可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "login-method-modal__mask--enter",
          sheetClass: "login-method-modal__sheet--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "login-method-modal__mask--leave",
        sheetClass: "login-method-modal__sheet--leave"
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
      // 阻止点击弹层内容时冒泡到遮罩，避免选择登录方式时误关闭。
    },

    handleMethodTap(event) {
      const { key } = event.currentTarget.dataset;
      const option = this.properties.options.find((item) => item.key === key);

      this.triggerEvent("select", {
        key,
        option
      });
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
