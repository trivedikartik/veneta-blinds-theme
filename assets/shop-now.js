class ShopMenu {
  constructor(shopNowRoot) {
    this.shopNowRoot = shopNowRoot;
    this.continueBtn = shopNowRoot.querySelector('.shop-now__continue');
    this.backBtn = shopNowRoot.querySelector('.shop-now__body__back-btn');
    this.desktopBackBtn = shopNowRoot.querySelector('.shop-now__back');
    this.allLists = shopNowRoot.querySelectorAll('.shop-now__base-items');
    this.allListItems = shopNowRoot.querySelectorAll('li.base-item');
    this.previousSelectedItem = '';
    this.listState = shopNowRoot.querySelector('[data-list-level="0"]');
    this.currentProductTitleElem = shopNowRoot.querySelector(
      '.shop-now__body__subtitle',
    );
    this.currentProductTitle = '';
    this.dynamicImagePlaceholder = shopNowRoot.querySelector(
      '.preview__dynamic__image',
    );

    this.urlParams = new URLSearchParams(window.location.search);

    this.init();
  }

  handleActiveLevel() {
    return this.shopNowRoot.querySelector('.js-current-select-level');
  }

  listItemIsSelected() {
    let currentActiveList = this.handleActiveLevel();
    let currentActiveListItems = currentActiveList.querySelectorAll(
      'li.base-item',
    );
    let listLevelItemIsSelected = [...currentActiveListItems].some(item =>
      item.classList.contains('js-is-selected-item'),
    );
    return listLevelItemIsSelected;
  }

  setSelectedItem(list, selectedItem) {
    let listItems = list.querySelectorAll('li.base-item');
    listItems.forEach(listItem => {
      listItem.classList.remove('js-is-selected-item');
    });
    selectedItem.classList.add('js-is-selected-item');

    this.handleImageRender(selectedItem);
    this.handleUrlParamsOnSelect(selectedItem);
  }

  goToNextList(selectedItem) {
    let currentListLevel =
      parseInt(selectedItem.parentElement.dataset.listLevel) + 1;
    let currentListHandle = selectedItem.dataset.targetListHandle;

    this.allLists.forEach(list => {
      if (
        parseInt(list.dataset.listLevel) === currentListLevel &&
        list.dataset.previousListHandle === currentListHandle
      )
        list.classList.add('js-current-select-level');
      else list.classList.remove('js-current-select-level');
    });

    this.previousSelectedItem = selectedItem;
    this.listState = this.shopNowRoot.querySelector('.js-current-select-level');
    this.handleBackBtnDisplay();
  }

  goToPreviousList(previousItem) {
    let previousSelectedList = previousItem.parentElement;
    this.allLists.forEach(list =>
      list.classList.remove('js-current-select-level'),
    );
    previousSelectedList.classList.add('js-current-select-level');
    this.listState = this.shopNowRoot.querySelector('.js-current-select-level');
    this.handleBackBtnDisplay();
  }

  handleContinueBtn(btnElement) {
    let currentActiveList = this.handleActiveLevel();
    let currentActiveListItems = currentActiveList.querySelectorAll(
      'li.base-item',
    );

    let selectedItem = [...currentActiveListItems].find(item =>
      item.classList.contains('js-is-selected-item'),
    );
    let hasOwnList = this.selectedItemHasOwnList(selectedItem);

    let targetItemUrl = selectedItem.dataset.targetUrl;

    if (hasOwnList) {
      this.goToNextList(selectedItem);
      this.listItemIsSelected()
        ? btnElement.removeAttribute('disabled')
        : btnElement.setAttribute('disabled', '');

      this.clearSelectedItem();
      this.handleProductTitle();
    } else {
      window.history.replaceState({}, '', `${window.location.pathname}`);
      window.location.pathname = targetItemUrl;
    }
  }

  handleBackBtn() {
    this.previousSelectedItem !== '' &&
      this.goToPreviousList(this.previousSelectedItem);
    this.clearSelectedItem();
    this.handleProductTitle();

    this.listItemIsSelected()
      ? this.continueBtn.removeAttribute('disabled')
      : this.continueBtn.setAttribute('disabled', '');
  }

  handleBackBtnDisplay() {
    parseInt(this.listState.dataset.listLevel) <= 0
      ? this.backBtn.classList.add('hide')
      : this.backBtn.classList.remove('hide');
    parseInt(this.listState.dataset.listLevel) <= 0
      ? this.desktopBackBtn.setAttribute('disabled', '')
      : this.desktopBackBtn.removeAttribute('disabled');
  }

  selectedItemHasOwnList(item) {
    let nextListLevel = parseInt(item.parentElement.dataset.listLevel) + 1;
    let nextListTargetHandle = item.dataset.targetListHandle;
    return [...this.allLists].some(
      list =>
        list.dataset.previousListHandle === nextListTargetHandle &&
        parseInt(list.dataset.listLevel) === nextListLevel,
    );
  }

  handleProductTitle() {
    let productTitle = this.listState.dataset.previousListTitle;
    this.currentProductTitle =
      productTitle !== undefined || productTitle !== undefined
        ? productTitle
        : '';
    this.currentProductTitleElem.innerHTML = this.currentProductTitle;
  }

  clearSelectedItem() {
    this.allListItems.forEach(item =>
      item.classList.remove('js-is-selected-item'),
    );
  }

  clearSelectedList() {
    this.allLists.forEach(item =>
      item.classList.remove('js-current-select-level'),
    );
  }

  clearUrlParams() {
    this.urlParams.delete('pre');
    this.urlParams.delete('step');
    this.urlParams.delete('current');
  }

  handleImageRender(item) {
    this.dynamicImagePlaceholder.classList.remove('js-image-available');

    let desktopImageUrl = item.dataset.itemDesktopImage;
    let mobileImageUrl = item.dataset.itemMobileImage;

    let desktopImagePlaceholder = this.dynamicImagePlaceholder.querySelector(
      '.shop-now__preview__desktop',
    );
    let mobileImagePlaceholder = this.dynamicImagePlaceholder.querySelector(
      '.shop-now__preview__mobile',
    );

    if (desktopImageUrl !== '') desktopImagePlaceholder.src = desktopImageUrl;
    if (mobileImageUrl !== '') mobileImagePlaceholder.src = mobileImageUrl;

    this.dynamicImagePlaceholder.classList.add('js-image-available');
  }

  handleUrlParamsOnSelect(item) {
    this.clearUrlParams();
    let { previousListHandle, listLevel } = item.parentElement.dataset;
    let { targetListHandle } = item.dataset;

    this.urlParams.set('step', listLevel);
    this.urlParams.set('current', targetListHandle);
    if (previousListHandle !== undefined)
      this.urlParams.set('pre', previousListHandle);

    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}?${this.urlParams}`,
    );
  }

  setFromURLParams() {
    let previousItemHandle = this.urlParams.get('pre');
    let listLevel = this.urlParams.get('step');
    let currentSelect = this.urlParams.get('current');

    if (
      previousItemHandle === null &&
      listLevel === null &&
      currentSelect === null
    )
      return;

    let previousListLevel = parseInt(listLevel - 1);

    if (previousItemHandle !== null) {
      this.previousSelectedItem = this.shopNowRoot.querySelector(
        `[data-list-level='${previousListLevel}'] [data-target-list-handle='${previousItemHandle}']`,
      );
    }

    this.clearSelectedList();

    if (previousItemHandle !== null) {
      this.shopNowRoot
        .querySelector(
          `[data-list-level='${listLevel}'][data-previous-list-handle='${previousItemHandle}']`,
        )
        .classList.add('js-current-select-level');
    } else if (parseInt(listLevel) === 0) {
      this.shopNowRoot
        .querySelector(`[data-list-level='${listLevel}']`)
        .classList.add('js-current-select-level');
    }

    this.listState = this.handleActiveLevel();

    this.shopNowRoot
      .querySelector(
        `ul.js-current-select-level [data-target-list-handle='${currentSelect}']`,
      )
      .click();

    this.handleBackBtnDisplay();
  }

  init() {
    this.handleBackBtnDisplay();

    const setSelectedItem = this.setSelectedItem.bind(this);
    const listItemIsSelected = this.listItemIsSelected.bind(this);
    const handleBackBtn = this.handleBackBtn.bind(this);
    const handleContinueBtn = this.handleContinueBtn.bind(this);
    const continueBtn = this.continueBtn;

    this.allListItems.forEach(listItem => {
      listItem.addEventListener('click', function (evt) {
        let targetItem = evt.currentTarget;
        let targetList = targetItem.parentElement;
        setSelectedItem(targetList, targetItem);
        listItemIsSelected() && continueBtn.removeAttribute('disabled');
      });
    });

    this.backBtn.addEventListener('click', function (evt) {
      handleBackBtn();
    });

    this.desktopBackBtn.addEventListener('click', function (evt) {
      handleBackBtn();
    });

    this.continueBtn.addEventListener('click', function (evt) {
      handleContinueBtn(evt.currentTarget);
    });

    this.setFromURLParams();
  }
}

const shopNowRoot = document.querySelector('.shop-now');
const shopMenu = new ShopMenu(shopNowRoot);
