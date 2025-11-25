export interface IUserInfo {
  authToken: string
  userAccountId: number
  countryCode: string
  solutionId: number
  shopId: number
  userID: string
  name: string | null
  language: string
  userRoleCode: string
  shopUserRoleId: number
  shopUserRoleCode: string | null
  lastestLoginDate: string
  isTemporaryPassword: boolean
  lastPasswordModificationDate: string
  isClientSearchedInBranches: boolean
  isExistingUserCredential: boolean
}

export interface IChainInfo {
  chainId: number
  branchType: number
  branchNumber: number
  boardType: number
  chainImages: any[]
  hqNoticeOption: number
  shareClient: boolean
  shareService: boolean
  shareProduct: boolean
  useOtherShopSharePrepaidCard: boolean
  useOtherShopSharePrepaidService: boolean
  allowShopService: boolean
  allowShopProduct: boolean
}

export interface IShopInfo {
  shopId: number
  registrationDate: string
  modificationDate: string
  expiryDateTS: number
  netmoneyBalance: number
  overdueMonths: number
  autoTransfer: boolean
  autoTransferDay: number
  taxInvoiceRequest: number
  taxInvoiceInfoId: number
  solutionName: string
  businessTypeName: string
  serviceTypeName: string
  chainInfo: IChainInfo
  timezone: number
  serviceAgreeDateTimeTS: number | null
  ownerMobileVerifyDateTimeTS: number | null
  shopLevel: number
  countryCode: string
  solutionId: number
  serviceTypeCode: string
  businessTypeCode: string
  shopName: string
  ownerName: string
  ownerMobileNumber: string
  managerName: string
  managerTitle: string
  mobileNumber: string
  messageRejected: boolean
  phoneNumber: string
  email: string
  emailRejected: boolean
  postCode: string
  address1: string
  address2: string
  shopRatingNumber: number
  referralSourceId: number | null
  referralSourceEtc: string | null
  issueShop: boolean
  shopStatus: number
  notes: string | null
  isAllowedClientDownloadData: boolean
  isExcludedVerify: boolean
}

export interface ILoginResponse {
  userAuthInfo: IUserInfo
  shopBasicInfo: IShopInfo
}
