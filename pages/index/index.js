Page({
  data: {
    showRuleModal: false,
    showLotteryResultModal: false,
    showMyPrizeModal: false,
    showMyPrizeRedeemedModal: false,
    showScanRedeemModal: false,
    showRedeemFailModal: false,
    showPrizeRedeemModal: false,
    showLoginMethodModal: false,
    showPlatformSelectModal: false,
    showChangshaWashouModal: false,
    showLotteryLoadingModal: false,
    selectedLoginMethod: "role",
    selectedPlatform: "wechat"
  },

  onUnload() {
    clearTimeout(this._lotteryLoadingTimer);
  },

  goActivity() {
    wx.navigateTo({
      url: "/packageActivity/pages/map/index"
    });
  },

  openMeetRuleModal() {
    this.setData({
      showRuleModal: true
    });
  },

  closeMeetRuleModal() {
    this.setData({
      showRuleModal: false
    });
  },

  openLotteryResultModal() {
    this.setData({
      showLotteryResultModal: true
    });
  },

  closeLotteryResultModal() {
    this.setData({
      showLotteryResultModal: false
    });
  },

  openMyPrizeModal() {
    this.setData({
      showMyPrizeModal: true
    });
  },

  closeMyPrizeModal() {
    this.setData({
      showMyPrizeModal: false
    });
  },

  openMyPrizeRedeemedModal() {
    this.setData({
      showMyPrizeRedeemedModal: true
    });
  },

  closeMyPrizeRedeemedModal() {
    this.setData({
      showMyPrizeRedeemedModal: false
    });
  },

  openScanRedeemModal() {
    this.setData({
      showScanRedeemModal: true
    });
  },

  closeScanRedeemModal() {
    this.setData({
      showScanRedeemModal: false
    });
  },

  handleScanRedeem() {
    wx.showToast({
      title: "这里接入 wx.scanCode",
      icon: "none"
    });
  },

  openRedeemFailModal() {
    this.setData({
      showRedeemFailModal: true
    });
  },

  closeRedeemFailModal() {
    this.setData({
      showRedeemFailModal: false
    });
  },

  handleRedeemRetry() {
    wx.showToast({
      title: "可在这里重新扫码",
      icon: "none"
    });
  },

  openPrizeRedeemModal() {
    this.setData({
      showPrizeRedeemModal: true
    });
  },

  closePrizeRedeemModal() {
    this.setData({
      showPrizeRedeemModal: false
    });
  },

  handlePrizeRedeemConfirm() {
    wx.showToast({
      title: "可在这里提交核销",
      icon: "none"
    });
  },

  openLoginMethodModal() {
    this.setData({
      showLoginMethodModal: true
    });
  },

  closeLoginMethodModal() {
    this.setData({
      showLoginMethodModal: false
    });
  },

  handleLoginMethodSelect(event) {
    const { key } = event.detail;

    this.setData({
      selectedLoginMethod: key
    });

    wx.showToast({
      title: key === "role" ? "选择游戏角色登录" : "选择游客模式",
      icon: "none"
    });
  },

  openPlatformSelectModal() {
    this.setData({
      showPlatformSelectModal: true
    });
  },

  closePlatformSelectModal() {
    this.setData({
      showPlatformSelectModal: false
    });
  },

  handlePlatformSelect(event) {
    const { key } = event.detail;

    this.setData({
      selectedPlatform: key
    });

    wx.showToast({
      title: key === "wechat" ? "选择微信" : "选择 QQ",
      icon: "none"
    });
  },

  openChangshaWashouModal() {
    this.setData({
      showChangshaWashouModal: true
    });
  },

  closeChangshaWashouModal() {
    this.setData({
      showChangshaWashouModal: false
    });
  },

  handleChangshaWashouEnter() {
    wx.showToast({
      title: "进入瓦友社",
      icon: "none"
    });
  },

  openLotteryLoadingModal() {
    clearTimeout(this._lotteryLoadingTimer);

    this.setData({
      showLotteryLoadingModal: true
    });

    this._lotteryLoadingTimer = setTimeout(() => {
      this.setData({
        showLotteryLoadingModal: false
      });
    }, 1600);
  }
});
