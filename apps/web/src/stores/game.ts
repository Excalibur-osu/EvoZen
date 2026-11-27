/**
 * Pinia 游戏状态 Store
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameState, GameMessage, MarketState, SmelterFuelId, SmelterOutputId } from '@evozen/shared-types'
import {
  createNewGame,
  saveGame,
  loadGame,
  exportSave,
  importSave,
  getBuildCost as coreGetBuildCost,
  canBuildStructure as coreCanBuildStructure,
  buildStructure as coreBuildStructure,
  manualGather as coreManualGather,
  enqueueStructure as coreEnqueueStructure,
  dequeueStructure as coreDequeueStructure,
  isTechAvailable as coreIsTechAvailable,
  getResearchCost as coreGetResearchCost,
  canResearchTech as coreCanResearchTech,
  researchTech as coreResearchTech,
  assignWorker as coreAssignWorker,
  removeWorker as coreRemoveWorker,
  setTaxRate as coreSetTaxRate,
  BASIC_STRUCTURES,
  BASIC_TECHS,
  manualCraft,
  getManualCraftPreview,
  assignCraftsman as coreAssignCraftsman,
  removeCraftsman as coreRemoveCraftsman,
  buildSeasonalFirework as coreBuildSeasonalFirework,
  setSeasonalFireworkActive as coreSetSeasonalFireworkActive,
  assignSmelter as coreAssignSmelter,
  removeSmelter as coreRemoveSmelter,
  type CraftableId,
  buyResource as coreBuyResource,
  sellResource as coreSellResource,
  getBuyPrice as coreGetBuyPrice,
  getSellPrice as coreGetSellPrice,
  getManualTradeLimit,
  getTradeRouteQtyLimit,
  setTradeRoute as coreSetTradeRoute,
  type TradeRoute,
  changeGovernment as coreChangeGovernment,
  getMaxTaxRate,
  GOVERNMENT_DEFS,
  type GovernmentType,
  canEnqueue as coreCanEnqueue,
  isQueueUnlocked as coreIsQueueUnlocked,
  toggleQueueMode as coreToggleQueueMode,
  getQueueMax,
  buildCrate as coreBuildCrate,
  buildContainer as coreBuildContainer,
  assignCrate as coreAssignCrate,
  unassignCrate as coreUnassignCrate,
  assignContainer as coreAssignContainer,
  unassignContainer as coreUnassignContainer,
  getCrateValue,
  getContainerValue,
  STORABLE_RESOURCES,
  CRATE_VALUE,
  CONTAINER_VALUE,
  CRATE_COST_PLYWOOD,
  CONTAINER_COST_STEEL,
  applyTechnophobeStartRewards,
  setBanquetActive as coreSetBanquetActive,
  normalizeChallengeStartOptions as coreNormalizeChallengeStartOptions,
  applyChallengeStartOptions as coreApplyChallengeStartOptions,
  resolveChallengeStartSpecies,
  type ChallengeStartOptions,
  assignSpeciesTraits,
  getSpeciesTraitDescriptors,
  applySpecialRaceTraits,
  applyAnnihilationRunMarker,
  runSimulationTick,
  // 军事系统
  mercCost as coreMercCost,
  hireMerc as coreHireMerc,
  warCampaign as coreWarCampaign,
  armyRating as coreArmyRating,
  garrisonSize as coreGarrisonSize,
  TACTIC_NAMES,
  // 进化系统
  purchaseEvoUpgrade as corePurchaseEvoUpgrade,
  advanceEvoStep as coreAdvanceEvoStep,
  evolveSentience as coreEvolveSentience,
  evolveRandomSentience as coreEvolveRandomSentience,
  getAvailableUpgrades,
  getAvailableSteps,
  getAvailableRaces,
  getSynthImitationTargets,
  getUpgradeCount,
  getUpgradeCost,
  PLANET_TRAITS,
  // ARPA 系统
  startArpaProject as coreStartArpa,
  stopArpaProject as coreStopArpa,
  setMonumentType as coreSetMonumentType,
  arpaCost,
  getArpaProjectState,
  getMonumentType,
  getAvailableArpaProjects,
  isArpaAvailable,
  ARPA_PROJECTS,
  MONUMENT_NAMES,
  type MonumentType,
  SPACE_ACTIONS,
  getSpaceActionCost as coreGetSpaceActionCost,
  canRunSpaceAction as coreCanRunSpaceAction,
  runSpaceAction as coreRunSpaceAction,
  SPACE_STRUCTURES,
  getSpaceBuildCost as coreGetSpaceBuildCost,
  canBuildSpaceStructure as coreCanBuildSpaceStructure,
  buildSpaceStructure as coreBuildSpaceStructure,
  INTERSTELLAR_STRUCTURES,
  getInterstellarBuildCost as coreGetInterstellarBuildCost,
  canBuildInterstellarStructure as coreCanBuildInterstellarStructure,
  buildInterstellarStructure as coreBuildInterstellarStructure,
  GALAXY_STRUCTURES,
  getGalaxyBuildCost as coreGetGalaxyBuildCost,
  canBuildGalaxyStructure as coreCanBuildGalaxyStructure,
  buildGalaxyStructure as coreBuildGalaxyStructure,
  getImplementedTaucetiStructuresForRegion as coreGetImplementedTaucetiStructuresForRegion,
  isTaucetiStructureVisible as coreIsTaucetiStructureVisible,
  getTaucetiBuildCost as coreGetTaucetiBuildCost,
  getCloneCitizenCost as coreGetCloneCitizenCost,
  canCloneCitizen as coreCanCloneCitizen,
  cloneCitizen as coreCloneCitizen,
  canBuildTaucetiStructure as coreCanBuildTaucetiStructure,
  buildTaucetiStructure as coreBuildTaucetiStructure,
  isTaucetiMissionAvailable as coreIsTaucetiMissionAvailable,
  canRunTaucetiMission as coreCanRunTaucetiMission,
  runTaucetiMission as coreRunTaucetiMission,
  isWomlingRelationAvailable as coreIsWomlingRelationAvailable,
  getWomlingRelationCost as coreGetWomlingRelationCost,
  canChooseWomlingRelation as coreCanChooseWomlingRelation,
  chooseWomlingRelation as coreChooseWomlingRelation,
  type TaucetiRegion,
  type TaucetiMissionDefinition,
  type TaucetiStructureDefinition,
  type WomlingRelation,
  assignFactoryLine as coreAssignFactoryLine,
  removeFactoryLine as coreRemoveFactoryLine,
  assignMiningDroid as coreAssignMiningDroid,
  removeMiningDroid as coreRemoveMiningDroid,
  type FactoryLineId,
  type MiningDroidTargetId,
  // Portal 系统
  PORTAL_REGIONS,
  PORTAL_BUILDINGS,
  fortressTick,
  setFortressGarrison as coreSetFortressGarrison,
  setFortressPatrols as coreSetFortressPatrols,
  setFortressPatrolSize as coreSetFortressPatrolSize,
  getFortressState as coreGetFortressState,
  isRegionUnlocked as coreIsRegionUnlocked,
  isBuildingVisible as coreIsPortalBuildingVisible,
  getPortalBuildCost as coreGetPortalBuildCost,
  canBuildPortalStructure as coreCanBuildPortalStructure,
  buildPortalStructure as coreBuildPortalStructure,
  getBuildingsByRegion as coreGetPortalBuildingsByRegion,
  ascendSpire as coreAscendSpire,
  type PortalRegionId,
  type PortalBuildingDef,
  // Governor 系统
  GOVERNOR_BACKGROUNDS,
  GOVERNOR_TASKS,
  generateGovernorCandidates,
  appointGovernor as coreAppointGovernor,
  fireGovernor as coreFireGovernor,
  setGovernorTask as coreSetGovernorTask,
  runGovernorTasks,
  govActive,
  getTaskSlotCount,
  type GovernorCandidate,
  type GovernorTaskId,
  // 魔法系统
  RITUAL_TYPES,
  setupRituals,
  setRitualPower as coreSetRitualPower,
  cancelRituals as coreCancelRituals,
  setupAlchemy,
  setAlchemyTarget as coreSetAlchemyTarget,
  ALCHEMY_RESOURCES,
  getAstrologySign,
  getAstrologyValue,
  conjureFood as coreConjureFood,
  buildShrine as coreBuildShrine,
  isMagicUniverse,
  magicTick,
  type RitualType,
  type ZodiacSign,
  // 成就系统
  ACHIEVEMENTS,
  FEATS,
  unlockAchievement,
  unlockFeat,
  countAchievements,
  calcUniverseLevel,
  calcMastery,
  checkAchievementHunterFeats,
  // 种族系统
  RACES,
  GENUS_DEFS,
  getAvailableBasicRaces as coreGetAvailableBasicRaces,
  applyRaceTraits,
  applyChallengeGeneTraits,
  getRaceFullTraits,
  getRaceTraitDetails,
  downgradeTraitRank,
  getRaceDisplayDefinition,
  getAltRaceView,
  applyAltRaceLock,
  applyAltRaceTraits,
  loadCustomRace,
  applyCustomRace,
  applyImitationTraits,
  TRAITS,
  type GenusId,
  type RaceTraitDetail,
  // 转生
  triggerReset as coreTriggerReset,
  canReset as coreCanReset,
  calcPrestigeGains as coreCalcPrestigeGains,
  type ResetType,
  // Truepath
  TRUEPATH_REGIONS,
  TRUEPATH_BUILDINGS,
  isTruepath,
  isTruepathRegionUnlocked,
  canBuildTruepath as coreCanBuildTruepath,
  buildTruepathStructure as coreBuildTruepathStructure,
  getGrapheneFactory as coreGetGrapheneFactory,
  assignGrapheneFeedstock as coreAssignGrapheneFeedstock,
  removeGrapheneFeedstock as coreRemoveGrapheneFeedstock,
  getTruepathBuildCost as coreGetTruepathBuildCost,
  getTruepathBuildingsByRegion as coreGetTruepathBuildingsByRegion,
  type GrapheneFeedstockId,
  type TruepathRegionId,
  getExplorerShips as coreGetExplorerShips,
  getExplorerCrewSize as coreGetExplorerCrewSize,
  getExplorerShipCost as coreGetExplorerShipCost,
  isTruepathShipyardPowered as coreIsTruepathShipyardPowered,
  canBuildExplorerShip as coreCanBuildExplorerShip,
  buildExplorerShip as coreBuildExplorerShip,
  canDispatchExplorerToTau as coreCanDispatchExplorerToTau,
  dispatchExplorerToTau as coreDispatchExplorerToTau,
  // Edenic
  EDENIC_REGIONS,
  EDENIC_BUILDINGS,
  isEdenicUnlocked,
  isEdenicRegionUnlocked,
  canBuildEdenic as coreCanBuildEdenic,
  buildEdenicStructure as coreBuildEdenicStructure,
  getEdenicBuildCost as coreGetEdenicBuildCost,
  getEdenicBuildingsByRegion as coreGetEdenicBuildingsByRegion,
  edenicTick,
  type EdenicRegionId,
  // Phase 5 新系统
  mechCost,
  mechRating,
  mechSize,
  getMechBayCapacity,
  startMechBuild as coreStartMechBuild,
  totalMechRating,
  type MechDef,
  attemptSpireFloor,
  getCurrentSpireInfo,
  canUseWomling,
  getServantsState,
  canUseServants,
} from '@evozen/game-core'
import { trainSpy as coreTrainSpy, startSpyAction as coreStartSpyAction } from '@evozen/game-core'

const RESET_TYPE_LABELS: Partial<Record<ResetType, string>> = {
  mad: 'MAD 核灭',
  bioseed: '生物播种',
  cataclysm: '灾变',
  blackhole: '黑洞',
  vacuum: '真空坍塌',
  ascend: '飞升',
  descend: '下潜',
  apotheosis: '神化',
  terraform: '地球化',
  aiApoc: 'AI 末日',
  matrix: '矩阵',
  retire: '退休',
  eden: '伊甸园',
}

function resetTypeLabel(type: ResetType): string {
  return RESET_TYPE_LABELS[type] ?? '转生'
}

export const useGameStore = defineStore('game', () => {
  // ---- 间谍外交操作 ----
  
  function trainSpy(govIndex: number) {
    const { success, messages } = coreTrainSpy(state.value, govIndex);
    for (const msg of messages) {
      addMessage(msg.text, msg.type, msg.category);
    }
    if (!success) {
      addMessage('金钱不足以训练间谍或条件不符。', 'warning', 'spy');
    }
  }

  function startEspionage(govIndex: number, action: string) {
    const { success, messages } = coreStartSpyAction(state.value, govIndex, action);
    for (const msg of messages) {
      addMessage(msg.text, msg.type, msg.category);
    }
    if (!success) {
      addMessage('发起行动失败：间谍不足或国家尚存未结算的行动。', 'warning', 'spy');
    }
  }

  // ---- 核心状态 ----
  const state = ref<GameState>(createNewGame())
  const messages = ref<GameMessage[]>([])
  const tickInterval = ref<ReturnType<typeof setInterval> | null>(null)
  const tickSpeed = ref(250) // ms per tick
  const isPaused = ref(false)
  const ticksSinceLastSave = ref(0)
  const lastSaveTime = ref(0)
  const isSettingsOpen = ref(false)

  // ---- 计算属性 ----
  const isEvolving = computed(() => state.value.race.species === 'protoplasm')
  const population = computed(() => {
    const species = state.value.race.species
    return state.value.resource[species]?.amount ?? 0
  })
  const year = computed(() => state.value.city.calendar?.year ?? 0)
  const day = computed(() => state.value.city.calendar?.day ?? 0)
  const season = computed(() => {
    const s = state.value.city.calendar?.season ?? 0
    return ['春天', '夏天', '秋天', '冬天'][s] ?? '春天'
  })
  const morale = computed(() => state.value.city.morale?.current ?? 100)
  const moraleCap = computed(() => state.value.city.morale?.cap ?? 125)
  const globalMultiplier = computed(() => {
    const m = morale.value
    if (m < 100) return +(m / 100).toFixed(2)
    return +(1 + (m - 100) / 200).toFixed(2)
  })

  const weatherLabel = computed(() => {
    const w = state.value.city.calendar?.weather ?? 2
    const t = state.value.city.calendar?.temp ?? 1
    const wind = state.value.city.calendar?.wind ?? 0
    // 对标 legacy/src/seasons.js weatherDescription()
    if (w === 0) {
      if (t === 0) {
        return wind === 1 ? '❄️ 暴风雪' : '❄️ 下雪'
      } else {
        return wind === 1 ? '⛈️ 暴风雨' : '🌧️ 下雨'
      }
    } else if (w === 1) {
      return wind === 1 ? '☁️ 多云&有风' : '☁️ 多云'
    } else {
      return wind === 1 ? '☀️ 晴朗&有风' : '☀️ 晴朗'
    }
  })

  const tempLabel = computed(() => {
    const t = state.value.city.calendar?.temp ?? 1
    // 对标 legacy/src/seasons.js tempDescription()
    if (t === 0) return '🌡️ 寒冷'
    if (t === 2) return '🌡️ 炎热'
    return '🌡️ 温度适中'
  })

  const moonLabel = computed(() => {
    const moon = state.value.city.calendar?.moon ?? 0
    // 对标 legacy/src/seasons.js moonDescription()
    if (moon === 0) return '🌑 新月'
    if (moon > 0 && moon < 7) return '🌒 娥眉月'
    if (moon === 7) return '🌓 上弦月'
    if (moon > 7 && moon < 14) return '🌔 盈凸月'
    if (moon === 14) return '🌕 满月'
    if (moon > 14 && moon < 21) return '🌖 亏凸月'
    if (moon === 21) return '🌗 下弦月'
    if (moon > 21) return '🌘 残月'
    return '🌑 新月'
  })

  const weatherTooltip = computed(() => {
    const w = state.value.city.calendar?.weather ?? 2
    const t = state.value.city.calendar?.temp ?? 1
    const wind = state.value.city.calendar?.wind ?? 0
    const lines = []

    // 天气描述
    lines.push(`天气: ${weatherLabel.value}`)

    // 温度描述
    const tempNames = ['寒冷', '温度适中', '炎热']
    lines.push(`温度: ${tempNames[t] ?? '温度适中'}`)
    lines.push(`风力: ${wind === 1 ? '有风' : '无风'}`)
    lines.push('———')

    // 天气对农业的影响
    if (t === 0) {
      if (w === 0) lines.push('农业产出: -30% (寒冷且雨雪)')
      else lines.push('农业产出: -15% (寒冷)')
    } else if (w === 2) {
      lines.push('农业产出: +10% (晴天)')
    } else {
      lines.push('农业产出: 正常')
    }

    // 天气对士气的影响
    if (w === 0 && t > 0) {
      if (wind === 1) lines.push('士气: -5 (雷暴)')
      else lines.push('士气: -2 (下雨)')
    } else if (w === 2) {
      if ((wind === 0 && t < 2) || (wind === 1 && t === 2)) {
        lines.push('士气: +2 (晴朗宜人)')
      }
    }

    return lines.join('\n')
  })

  // ---- 方法 ----

  /** 初始化游戏：尝试读档，否则新建 */
  function init() {
    const saved = loadGame()
    if (saved) {
      state.value = saved
      syncRaceTraits()
      try {
        const savedMsgs = localStorage.getItem('evozen_recent_messages')
        if (savedMsgs) messages.value = JSON.parse(savedMsgs)
      } catch {
        /* ignore parser error */
      }
      addMessage('读取存档成功。', 'success', 'progress')
    } else {
      state.value = createNewGame()
      addMessage('欢迎来到 EvoZen！你是原始软泥中的原生质。', 'info', 'progress')
    }
    startLoop()
  }

  /** 启动游戏循环 */
  function startLoop() {
    if (tickInterval.value) clearInterval(tickInterval.value)
    tickInterval.value = setInterval(() => {
      if (!isPaused.value) {
        doTick()
      }
    }, tickSpeed.value)
  }

  /** 执行一个 tick */
  function doTick() {
    const tickOutput = runSimulationTick(state.value)
    state.value = tickOutput.state
    const ts = new Date().toLocaleTimeString('zh-CN', { hour12: false })
    let hasNew = false
    for (const msg of tickOutput.result.messages) {
      if (!msg.timestamp) msg.timestamp = ts
      messages.value.push(msg)
      hasNew = true
    }
    if (hasNew && messages.value.length > 200) {
      messages.value = messages.value.slice(-100)
    }
    if (hasNew) persistMessages()

    // 自动存档（真实世界的 tick，大约每 2000 tick = 500秒 = 8分钟，与原版一致保证稳健性）
    ticksSinceLastSave.value++
    if (ticksSinceLastSave.value >= 2000) {
      save()
      ticksSinceLastSave.value = 0
    }
  }

  function syncRaceTraits(mainType?: string) {
    const speciesId = state.value.race.species
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      applyCustomRace(state.value, speciesId === 'hybrid', mainType as keyof typeof GENUS_DEFS | undefined)
    } else if (speciesId in RACES) {
      applyRaceTraits(state.value, speciesId as keyof typeof RACES, mainType as keyof typeof GENUS_DEFS | undefined)
    } else {
      assignSpeciesTraits(state.value.race, speciesId)
    }
    applySpecialRaceTraits(state.value, state.value.race.species)
  }

  function getTechCost(techId: string): Record<string, number> {
    return coreGetResearchCost(state.value, techId)
  }

  /** 暂停/恢复 */
  function togglePause() {
    isPaused.value = !isPaused.value
  }

  /** 打开/关闭设置页 */
  function toggleSettings() {
    isSettingsOpen.value = !isSettingsOpen.value
  }

  /** 手动/自动存档 */
  function save() {
    const ok = saveGame(state.value)
    if (ok) {
      lastSaveTime.value = Date.now()
    } else {
      addMessage('存档遇到问题，进度未保存。', 'danger', 'progress')
    }
  }

  /** 硬重置游戏 */
  function hardReset() {
    state.value = createNewGame()
    saveGame(state.value)
    messages.value = []
    addMessage('游戏已硬重置，所有进度被清空。', 'warning', 'progress')
  }

  /** 导出存档 */
  function getExportString(): string {
    return exportSave(state.value)
  }

  /** 导入存档 */
  function doImport(encoded: string): boolean {
    const loaded = importSave(encoded)
    if (loaded) {
      state.value = loaded
      addMessage('导入存档成功！', 'success', 'progress')
      return true
    }
    addMessage('导入存档失败，数据无效。', 'danger', 'progress')
    return false
  }

  /** 添加消息 */
  function addMessage(text: string, type: GameMessage['type'] = 'info', category = 'progress') {
    const timestamp = new Date().toLocaleTimeString('zh-CN', { hour12: false })
    messages.value.push({ text, type, category, timestamp })
    if (messages.value.length > 200) {
      messages.value = messages.value.slice(-100)
    }
    persistMessages()
  }

  /** 同步消息到 localStorage */
  function persistMessages() {
    try {
      localStorage.setItem('evozen_recent_messages', JSON.stringify(messages.value))
    } catch {
      /* ignore storage quota space out errors */
    }
  }

  /** 清空消息 */
  function clearMessages() {
    messages.value = []
    persistMessages()
  }

  // ---- 建筑操作 ----

  /** 检查是否能购买建筑 */
  function canAfford(structureId: string): boolean {
    return coreCanBuildStructure(state.value, structureId)
  }

  /** 获取建筑费用 */
  function getBuildCost(structureId: string): Record<string, number> {
    return coreGetBuildCost(state.value, structureId)
  }

  /** 建造建筑 */
  function build(structureId: string) {
    const def = BASIC_STRUCTURES.find(s => s.id === structureId)
    if (!def) return
    const result = coreBuildStructure(state.value, structureId)
    if (!result) return
    state.value = result
    addMessage(`${def.name}已竣工。`, 'success', 'progress')
  }

  function setBanquetActive(active: boolean) {
    if (!coreSetBanquetActive(state.value, active)) return
    addMessage(active ? '餐馆已营业。' : '餐馆已停业，积累的强度已重置。', 'info', 'progress')
  }

  // ---- 建筑队列操作 ----

  const isQueueUnlocked = computed(() => coreIsQueueUnlocked(state.value))
  const queueMax = computed(() => getQueueMax(state.value))
  const canEnqueueBuilding = computed(() => coreCanEnqueue(state.value))

  function enqueueBuilding(structureId: string) {
    const def = BASIC_STRUCTURES.find(s => s.id === structureId)
    if (!def) return
    const result = coreEnqueueStructure(state.value, structureId)
    if (!result) return
    state.value = result
    addMessage(`已将 ${def.name} 加入建造队列。`, 'info', 'progress')
  }

  function dequeueBuilding(index: number) {
    const result = coreDequeueStructure(state.value, index)
    if (result) {
      state.value = result
    }
  }

  function toggleQueue() {
    coreToggleQueueMode(state.value)
  }

  // ---- 科技操作 ----

  /** 检查科技是否可见可研究 */
  function isTechAvailable(techId: string): boolean {
    return coreIsTechAvailable(state.value, techId)
  }

  function canAffordTech(techId: string): boolean {
    return coreCanResearchTech(state.value, techId)
  }

  function research(techId: string) {
    const def = BASIC_TECHS.find(t => t.id === techId)
    if (!def) return
    const result = coreResearchTech(state.value, techId)
    if (!result) return
    if (techId === 'matter_replicator' && result.race.universe === 'antimatter' && result.race['amexplode']) {
      state.value = coreTriggerReset(result, 'mad') ?? result
      addMessage('反物质复制器失控并引发了湮灭。', 'danger', 'progress')
      return
    }
    state.value = result
    addMessage(
      techId === 'alien_outpost'
        ? '外星前哨是一座研究实验室；其中的设计图揭示了空间跃迁之门。'
        : `🔬 ${def.name} 研发完成！`,
      'special',
      'progress',
    )
  }

  // ---- 岗位操作 ----

  function assignWorker(jobId: string) {
    const result = coreAssignWorker(state.value, jobId)
    if (result) {
      state.value = result
    }
  }

  function removeWorker(jobId: string) {
    const result = coreRemoveWorker(state.value, jobId)
    if (result) {
      state.value = result
    }
  }

  // ---- 进化阶段操作 ----

  /** 手动收集 RNA（legacy: evolution-rna action，+1/tick，RNA 未满时可点击） */
  function gatherRNA() {
    const rna = state.value.resource['RNA']
    if (rna && rna.amount < rna.max) {
      rna.amount = Math.min(rna.max, rna.amount + 1)
    }
  }

  /** 手动合成 DNA（legacy: evolution-dna action，消耗 2 RNA → 1 DNA） */
  function formDNA() {
    const rna = state.value.resource['RNA']
    const dna = state.value.resource['DNA']
    if (rna && dna && rna.amount >= 2 && dna.amount < dna.max) {
      rna.amount -= 2
      dna.amount += 1
    }
  }

  /** 购买进化升级（membrane/organelles/nucleus/eukaryotic_cell/mitochondria） */
  function purchaseUpgrade(upgradeId: string) {
    const result = corePurchaseEvoUpgrade(state.value, upgradeId)
    if (result) {
      state.value = result
    } else {
      addMessage('RNA 或 DNA 不足，无法购买该升级。', 'warning', 'progress')
    }
  }

  /** 推进进化步骤（有性生殖/吞噬/多细胞等），消耗 DNA */
  function advanceStep(stepId: string) {
    // ⚠️ 必须在 state 更新前查名称：完成后该步骤不再出现在 getAvailableSteps 里
    const stepName = getAvailableSteps(state.value).find(s => s.id === stepId)?.name ?? stepId
    const result = coreAdvanceEvoStep(state.value, stepId)
    if (result) {
      state.value = result
      addMessage(`🧬 进化突破：${stepName}！`, 'special', 'progress')
    } else {
      addMessage('DNA 不足或条件不满足，无法推进进化。', 'warning', 'progress')
    }
  }

  /** 快速开始（跳过进化阶段，直接以人类身份开始文明） */
  function startCivilization(speciesId: string, ptrait: string = 'none', challenges?: ChallengeStartOptions) {
    _applyStartCivilization(speciesId, ptrait, challenges)
  }

  /**
   * 最终进化：选择种族 → sentience → 进入文明
   * 对标 legacy L5195-5212 action() + sentience()
   */
  function chooseRace(
    speciesId: string,
    ptrait: string = 'none',
    challenges?: ChallengeStartOptions,
    options: { imitationTarget?: string } = {},
  ) {
    const normalizedChallenges = coreNormalizeChallengeStartOptions(state.value, challenges)
    if (normalizedChallenges?.mode === 'warlord' && !canUseWarlordOriginSpecies(speciesId)) {
      addMessage('战争之主不能以自定义种族、混血自定义或纳米群作为起源种族。', 'warning', 'progress')
      return
    }
    const sentienceResult = coreEvolveSentience(state.value, speciesId, options)
    if (!sentienceResult) {
      addMessage('进化条件不满足或资源不足，请确认 RNA/DNA 充足且已完成人形化进化。', 'warning', 'progress')
      return
    }
    state.value = sentienceResult.state
    _applyStartCivilization(
      sentienceResult.speciesId,
      ptrait,
      normalizedChallenges,
      sentienceResult.mainType,
      sentienceResult.imitationTarget,
    )
  }

  function randomSentience(ptrait: string = 'none', challenges?: ChallengeStartOptions) {
    const normalizedChallenges = coreNormalizeChallengeStartOptions(state.value, challenges)
    if (normalizedChallenges?.mode === 'warlord') {
      addMessage('战争之主需要指定一个合法起源种族，不能使用随机觉醒。', 'warning', 'progress')
      return
    }
    const sentienceResult = coreEvolveRandomSentience(state.value)
    if (!sentienceResult) {
      addMessage('随机觉醒条件不满足或资源不足，请确认 RNA/DNA 充足且已完成一个属类进化。', 'warning', 'progress')
      return
    }
    state.value = sentienceResult.state
    _applyStartCivilization(sentienceResult.speciesId, ptrait, normalizedChallenges, sentienceResult.mainType)
  }

  /** 内部：初始化文明阶段状态 */
  function _applyStartCivilization(
    speciesId: string,
    ptrait: string = 'none',
    challenges?: ChallengeStartOptions,
    mainType?: string,
    imitationTarget?: string,
  ) {
    const normalizedChallenges = coreNormalizeChallengeStartOptions(state.value, challenges)
    const startSpeciesId = resolveChallengeStartSpecies(speciesId, normalizedChallenges)
    const resolvedMainType = mainType ?? getSpeciesMainType(speciesId)
    const replacedBySpecialSpecies = startSpeciesId !== speciesId

    try {
      localStorage.setItem('evozen_has_evolved_once', 'true')
    } catch (e) {
      console.warn('Failed to save evolution status to localStorage', e)
    }

    state.value.race.species = startSpeciesId
    state.value.city.ptrait = ptrait
    syncRaceTraits(replacedBySpecialSpecies ? undefined : resolvedMainType)
    applyAnnihilationRunMarker(state.value)
    if (state.value.race['imitation']) {
      if (imitationTarget) state.value.race['srace'] = imitationTarget
      else delete state.value.race['srace']
      applyImitationTraits(state.value)
    }
    if (replacedBySpecialSpecies && isJunkLikeSpecies(startSpeciesId) && resolvedMainType) {
      state.value.race['jtype'] = resolvedMainType
      state.value.race['maintype'] = resolvedMainType
    }
    if (normalizedChallenges?.mode === 'warlord') {
      applyWarlordOrigin(speciesId)
    }
    coreApplyChallengeStartOptions(state.value, normalizedChallenges)
    const altRace = applyAltRaceLock(state.value, startSpeciesId)
    if (altRace) applyAltRaceTraits(state.value, startSpeciesId)
    applyChallengeGeneTraits(state.value)

    // 初始化种族人口资源（0个初始人口，上限0，需靠盖房）
    state.value.resource[startSpeciesId] = {
      name: getRaceDisplayName(startSpeciesId),
      display: true,
      value: 0,
      amount: 0,
      max: 0,
      rate: 0,
      crates: 0,
      diff: 0,
      delta: 0,
    }

    // 给予初始资源（除了木材，其他资源初始隐藏，且均为0）
    state.value.resource['Food'].display = false // 由棍棒解锁
    state.value.resource['Food'].amount = 0
    state.value.resource['Lumber'].display = true
    state.value.resource['Lumber'].amount = 0
    state.value.resource['Stone'].display = false // 由骨制工具解锁
    state.value.resource['Stone'].amount = 0
    state.value.resource['Furs'].display = false // 由猎场/驻军解锁
    state.value.resource['Furs'].amount = 0
    applyTechnophobeStartRewards(state.value)

    // 隐藏进化资源
    state.value.resource['RNA'].display = false
    if (state.value.resource['DNA']) {
      state.value.resource['DNA'].display = false
    }

    const hunter = state.value.civic['hunter'] as { workers: number; display: boolean }
    if (hunter) {
      hunter.workers = 0
    }

    // 设置 UI
    state.value.settings.showEvolution = false
    state.value.settings.showCity = true

    const label = getRaceDisplayName(startSpeciesId)
    const traitSummary = getCurrentRaceTraitLabels().join(' / ')
    addMessage(`🎉 进化完成！你的 ${label} 部落踏上了文明之路。`, 'special', 'progress')
    if (altRace) {
      addMessage(`🎭 节日外观已锁定：${altRace.name}`, 'info', 'progress')
    }
    if (traitSummary) {
      addMessage(`🧬 当前种族特质：${traitSummary}`, 'info', 'progress')
    }
    const challengeSummary = describeChallengeStartOptions(normalizedChallenges)
    if (challengeSummary) {
      addMessage(`⚑ 开局挑战：${challengeSummary}`, 'special', 'progress')
    }
    addMessage(`💡 提示：万幸的是你已经懂得如何在荒野中收集木材。先从周围捡拾一些木头，看能发掘出什么吧。`, 'info', 'progress')
  }

  function getSpeciesMainType(speciesId: string): string | undefined {
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      const config = loadCustomRace(state.value, speciesId === 'hybrid')
      if (!config) return undefined
      return config.genus === 'hybrid'
        ? config.hybrid?.find(type => (state.value.tech[`evo_${type}`] ?? 0) >= 2) ?? config.hybrid?.[0]
        : config.genus
    }
    const race = RACES[speciesId as keyof typeof RACES]
    if (!race) return undefined
    return race.type === 'hybrid'
      ? race.hybrid?.find(type => (state.value.tech[`evo_${type}`] ?? 0) >= 2) ?? race.hybrid?.[0]
      : race.type
  }

  function isJunkLikeSpecies(speciesId: string): boolean {
    return speciesId === 'junker' || speciesId === 'sludge' || speciesId === 'ultra_sludge'
  }

  function applyWarlordOrigin(originSpeciesId: string) {
    state.value.race['absorbed'] = [originSpeciesId]
    state.value.race['origin'] = originSpeciesId
    const originRace = RACES[originSpeciesId as keyof typeof RACES]
    const fanaticism = originRace?.fanaticism
    if (!fanaticism || fanaticism === 'none') return
    const traitId = fanaticism === 'kindling_kindred' ? 'iron_wood' : fanaticism
    state.value.race[traitId] = 0.5
  }

  function canUseWarlordOriginSpecies(speciesId: string): boolean {
    return !['custom', 'hybrid', 'nano'].includes(speciesId)
  }

  function getRaceDisplayName(speciesId: string): string {
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      const config = loadCustomRace(state.value, speciesId === 'hybrid')
      if (config?.name) return config.name
    }
    return getRaceDisplayDefinition(speciesId, state.value)?.name ?? speciesId
  }

  function getRaceDisplayDesc(speciesId: string): string {
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      const config = loadCustomRace(state.value, speciesId === 'hybrid')
      if (config?.desc) return config.desc
    }
    return getRaceDisplayDefinition(speciesId, state.value)?.desc ?? ''
  }

  function getRaceDisplayHome(speciesId: string): string {
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      const config = loadCustomRace(state.value, speciesId === 'hybrid')
      if (config?.home) return config.home
    }
    return getRaceDisplayDefinition(speciesId, state.value)?.home ?? ''
  }

  function getRaceAltLabel(speciesId: string): string | null {
    const alt = getAltRaceView(speciesId, state.value)
    return alt ? `节日外观：${alt.name}` : null
  }

  function getRaceTraitLabels(speciesId: string): string[] {
    return getRaceTraitDetailsForDisplay(speciesId).map(formatRaceTraitDetail)
  }

  function getCurrentRaceTraitLabels(): string[] {
    return getCurrentRaceTraitDetails().map(formatRaceTraitDetail)
  }

  function getCurrentRaceTraitDetails(): RaceTraitDetail[] {
    const raceState = state.value.race as Record<string, unknown>
    const fanaticism = typeof raceState.fanaticism === 'string' ? raceState.fanaticism : undefined
    return Object.keys(TRAITS).flatMap((traitId) => {
      const rank = raceState[traitId]
      return typeof rank === 'number' && rank !== 0
        ? [makeRaceTraitDetail(traitId, rank, fanaticism)]
        : []
    })
  }

  function getRaceTraitDetailsForDisplay(speciesId: string): RaceTraitDetail[] {
    if (speciesId === 'custom' || speciesId === 'hybrid') {
      const config = loadCustomRace(state.value, speciesId === 'hybrid')
      if (config) {
        const mainType = getSpeciesMainType(speciesId)
        const traitRanks: Record<string, number> = {
          ...(GENUS_DEFS[config.genus]?.traits ?? {}),
        }
        for (const genusId of config.hybrid ?? []) {
          for (const [traitId, rank] of Object.entries(GENUS_DEFS[genusId]?.traits ?? {})) {
            traitRanks[traitId] = genusId === mainType ? rank : downgradeTraitRank(rank)
          }
        }
        for (const traitId of config.traits) {
          traitRanks[traitId] = config.ranks?.[traitId] ?? 1
        }
        return Object.entries(traitRanks).map(([id, rank]) => makeRaceTraitDetail(id, rank, config.fanaticism))
      }
    }
    if (speciesId in RACES) {
      return getRaceTraitDetails(speciesId as keyof typeof RACES, getSpeciesMainType(speciesId) as GenusId | undefined)
    }
    return getSpeciesTraitDescriptors(speciesId).map(trait => makeRaceTraitDetail(trait.id, 1, undefined, trait.label))
  }

  function makeRaceTraitDetail(id: string, rank: number, fanaticism?: string, label?: string): RaceTraitDetail {
    const def = TRAITS[id]
    return {
      id,
      name: label ?? def?.name ?? id,
      desc: def?.desc ?? '',
      rank,
      val: def?.val ?? 0,
      type: def?.type ?? '',
      isFanaticism: fanaticism === id,
    }
  }

  function formatRaceTraitDetail(trait: RaceTraitDetail): string {
    const rank = trait.rank !== 1 ? ` ×${trait.rank}` : ''
    const fan = trait.isFanaticism ? '（狂热）' : ''
    return `${trait.name}${rank}${fan}`
  }

  function describeChallengeFlags(challenges: ChallengeStartOptions): string[] {
    const mode = challenges.mode ?? 'standard'
    if (mode === 'truepath' || mode === 'lone_survivor') {
      return ['削弱', '坏基因', '禁贸易', '禁制造']
    }
    if (mode === 'cataclysm' || mode === 'warlord' || mode === 'banana' || mode === 'junker' || mode === 'fasting') {
      return [state.value.race.universe === 'antimatter' ? '弱化精通' : '无质粒', '禁 CRISPR', '禁贸易', '禁制造']
    }
    const parts: string[] = []
    if (challenges.noPlasmid) parts.push('无质粒')
    if (challenges.weakMastery) parts.push('弱化精通')
    if (challenges.noTrade) parts.push('禁贸易')
    if (challenges.noCraft) parts.push('禁制造')
    if (challenges.noCrispr) parts.push('禁 CRISPR')
    if (challenges.joyless) parts.push('无趣')
    if (challenges.steelen) parts.push('无钢')
    if (challenges.decay) parts.push('衰变')
    if (challenges.emfield) parts.push('E.M. 磁场')
    if (challenges.inflation) parts.push('通货膨胀')
    if (challenges.orbitDecay) parts.push('轨道衰退')
    if (challenges.gravityWell) parts.push('重力井')
    if (challenges.witchHunter) parts.push('猎巫')
    if (challenges.sludge) parts.push('污泥族')
    if (challenges.ultraSludge) parts.push('超级污泥族')
    return parts
  }

  function describeChallengeStartOptions(challenges?: ChallengeStartOptions): string {
    const labels: Record<NonNullable<ChallengeStartOptions['mode']>, string> = {
      standard: '',
      cataclysm: '灾变',
      lone_survivor: '孤独幸存者',
      truepath: '真相之路',
      warlord: '战争之主',
      banana: '香蕉共和国',
      junker: '废物种',
      fasting: '无尽饥饿',
    }
    const parts: string[] = []
    const mode = challenges?.mode ?? 'standard'
    if (mode !== 'standard') parts.push(labels[mode])
    if (challenges) parts.push(...describeChallengeFlags(challenges))
    return parts.join(' / ')
  }

  /** 手动搜集资源（早期采集） */
  function gather(resourceId: string) {
    const result = coreManualGather(state.value, resourceId)
    if (result) {
      state.value = result
    }
  }

  // ---- 合成操作 ----

  /** 手动合成一次（一键制作） */
  function doCraft(craftId: CraftableId, qty: number = 1) {
    const preview = getManualCraftPreview(state.value, craftId, qty)
    const result = manualCraft(state.value, craftId, qty)
    if (result) {
      state.value = result
      const names: Record<string, string> = {
        Plywood: '胶合板',
        Brick: '砖块',
        Wrought_Iron: '锻铁',
        Sheet_Metal: '金属板',
        Mythril: '秘银',
        Aerogel: '气凝胶',
        Nanoweave: '纳米织物',
        Scarletite: '猩红石',
        Quantium: '量子素',
        Thermite: '铝热剂',
      }
      const output = Number((preview?.output ?? qty).toFixed(4)).toLocaleString('zh-CN')
      addMessage(`⚒ 手动合成了 ${output} 份${names[craftId] ?? craftId}。`, 'success', 'progress')
    } else {
      addMessage('材料不足，无法合成。', 'warning', 'progress')
    }
  }

  /** 给指定合成产线增加一个工匠 */
  function assignCraftLine(craftId: CraftableId) {
    const result = coreAssignCraftsman(state.value, craftId)
    if (result) {
      state.value = result
    }
  }

  /** 从指定合成产线移除一个工匠 */
  function removeCraftLine(craftId: CraftableId) {
    const result = coreRemoveCraftsman(state.value, craftId)
    if (result) {
      state.value = result
    }
  }

  function assignFactoryLine(lineId: FactoryLineId) {
    const result = coreAssignFactoryLine(state.value, lineId)
    if (result) {
      state.value = result
    }
  }

  function removeFactoryLine(lineId: FactoryLineId) {
    const result = coreRemoveFactoryLine(state.value, lineId)
    if (result) {
      state.value = result
    }
  }

  function assignMiningDroid(targetId: MiningDroidTargetId) {
    const result = coreAssignMiningDroid(state.value, targetId)
    if (result) {
      state.value = result
    }
  }

  function removeMiningDroid(targetId: MiningDroidTargetId) {
    const result = coreRemoveMiningDroid(state.value, targetId)
    if (result) {
      state.value = result
    }
  }

  // ---- 熔炉操作 ----
  function assignSmelter(category: 'fuel', type: SmelterFuelId): void
  function assignSmelter(category: 'output', type: SmelterOutputId): void
  function assignSmelter(category: 'fuel' | 'output', type: SmelterFuelId | SmelterOutputId) {
    const result = category === 'fuel'
      ? coreAssignSmelter(state.value, 'fuel', type as SmelterFuelId)
      : coreAssignSmelter(state.value, 'output', type as SmelterOutputId)
    if (result) {
      state.value = result
    }
  }

  function removeSmelter(category: 'fuel', type: SmelterFuelId): void
  function removeSmelter(category: 'output', type: SmelterOutputId): void
  function removeSmelter(category: 'fuel' | 'output', type: SmelterFuelId | SmelterOutputId) {
    const result = category === 'fuel'
      ? coreRemoveSmelter(state.value, 'fuel', type as SmelterFuelId)
      : coreRemoveSmelter(state.value, 'output', type as SmelterOutputId)
    if (result) {
      state.value = result
    }
  }

  // ---- 贸易操作 ----

  /** 手动买入资源 */
  function tradeBuy(resourceId: string, qty: number = 1) {
    const result = coreBuyResource(state.value, resourceId, qty)
    if (result) {
      state.value = result
    } else {
      addMessage('金币不足或仓库已满。', 'warning', 'progress')
    }
  }

  /** 手动卖出资源 */
  function tradeSell(resourceId: string, qty: number = 1) {
    const result = coreSellResource(state.value, resourceId, qty)
    if (result) {
      state.value = result
    } else {
      addMessage('资源不足，无法出售。', 'warning', 'progress')
    }
  }

  /** 设置贸易路线 */
  function updateTradeRoute(index: number, route: TradeRoute) {
    state.value = coreSetTradeRoute(state.value, index, route)
  }

  function setMarketTradeQty(qty: number) {
    const limit = getManualTradeLimit(state.value)
    const nextQty = Math.max(1, Math.min(Math.floor(qty), limit))
    const market: MarketState = state.value.city.market ?? { active: false, qty: nextQty }
    market.qty = nextQty
    state.value.city.market = market
  }

  function adjustMarketTradeQty(delta: number) {
    const currentQty = state.value.city.market?.qty ?? 1
    setMarketTradeQty(currentQty + delta)
  }

  function getBuyPrice(resourceId: string): number {
    return coreGetBuyPrice(resourceId, state.value)
  }

  function getSellPrice(resourceId: string): number {
    return coreGetSellPrice(resourceId, state.value)
  }

  // ---- 政府操作 ----

  /**
   * 切换政体
   * 对标 legacy/src/civics.js setGov()；冷却期间（govern.rev > 0）不可再次切换
   */
  function changeGov(govType: GovernmentType) {
    const result = coreChangeGovernment(state.value, govType)
    if (result) {
      state.value = result
      const def = GOVERNMENT_DEFS.find(d => d.id === govType)
      addMessage(`⚖️ 政体已变更为「${def?.name ?? govType}」，新制度冷却中…`, 'special', 'progress')
    } else {
      addMessage('政体切换条件未满足或仍在冷却中。', 'warning', 'progress')
    }
  }

  /**
   * 设置税率，钳位在 [0, maxTaxRate] 范围
   * 对标 legacy/src/civics.js taxRates 绑定
   */
  function setTaxRate(rate: number) {
    state.value = coreSetTaxRate(state.value, rate)
  }

  // ---- 仓储操作 ----

  /** 建造板条箱 */
  function doBuildCrate(qty: number = 1) {
    const result = coreBuildCrate(state.value, qty)
    if (result) {
      state.value = result
      addMessage(`📦 建造了 ${qty} 个板条箱。`, 'success', 'progress')
    } else {
      addMessage('胶合板不足或板条箱已达上限。', 'warning', 'progress')
    }
  }

  /** 建造集装箱 */
  function doBuildContainer(qty: number = 1) {
    const result = coreBuildContainer(state.value, qty)
    if (result) {
      state.value = result
      addMessage(`📦 建造了 ${qty} 个集装箱。`, 'success', 'progress')
    } else {
      addMessage('钢材不足或集装箱已达上限。', 'warning', 'progress')
    }
  }

  /** 给资源分配板条箱 */
  function doAssignCrate(resourceId: string, qty: number = 1) {
    const result = coreAssignCrate(state.value, resourceId, qty)
    if (result) { state.value = result }
  }

  /** 从资源取消分配板条箱 */
  function doUnassignCrate(resourceId: string, qty: number = 1) {
    const result = coreUnassignCrate(state.value, resourceId, qty)
    if (result) { state.value = result }
  }

  /** 给资源分配集装箱 */
  function doAssignContainer(resourceId: string, qty: number = 1) {
    const result = coreAssignContainer(state.value, resourceId, qty)
    if (result) { state.value = result }
  }

  /** 从资源取消分配集装箱 */
  function doUnassignContainer(resourceId: string, qty: number = 1) {
    const result = coreUnassignContainer(state.value, resourceId, qty)
    if (result) { state.value = result }
  }

  // ---- 军事操作 ----

  /** 设置战术等级 (0-4) */
  function setTactic(level: number) {
    const garrison = state.value.civic.garrison;
    if (!garrison) return;
    garrison.tactic = Math.max(0, Math.min(4, Math.floor(level)));
  }

  /** 调整出征人数 */
  function setRaid(count: number) {
    const garrison = state.value.civic.garrison;
    if (!garrison) return;
    const maxRaid = Math.max(0, garrison.workers - garrison.crew);
    garrison.raid = Math.max(0, Math.min(maxRaid, Math.floor(count)));
  }

  /** 雇佣佣兵 */
  function doHireMerc() {
    const result = coreHireMerc(state.value);
    if (result.success) {
      addMessage(`💰 花费 ${result.cost} 金币雇佣了一名佣兵！`, 'success', 'combat');
    } else {
      if (state.value.civic.garrison.workers >= state.value.civic.garrison.max) {
        addMessage('兵营已满，无法雇佣更多佣兵。', 'warning', 'combat');
      } else {
        addMessage(`金币不足。需要 ${result.cost} 金币。`, 'warning', 'combat');
      }
    }
  }

  /** 发起战役 */
  function doWarCampaign(govIndex: number) {
    const result = coreWarCampaign(state.value, govIndex);
    for (const msg of result.messages) {
      messages.value.push(msg);
    }
    if (messages.value.length > 200) {
      messages.value = messages.value.slice(-100);
    }
  }

  /** 获取佣兵费用 */
  function getMercCost(): number {
    return coreMercCost(state.value);
  }

  /** 获取军队评级 */
  function getArmyRating(soldiers?: number): number {
    const count = soldiers ?? coreGarrisonSize(state.value);
    return coreArmyRating(count, state.value);
  }

  /** 获取可用兵力 */
  function getGarrisonSize(): number {
    return coreGarrisonSize(state.value);
  }

  /** 启动 ARPA 项目 */
  function startArpa(projectId: string) {
    const result = coreStartArpa(state.value, projectId)
    if (result) {
      state.value = result
      const def = ARPA_PROJECTS.find(p => p.id === projectId)
      addMessage(`🏗️ 开始建造：${def?.name ?? '未知项目'}，资源将分批收取。`, 'info', 'progress')
    }
  }

  /** 停止 ARPA 项目 */
  function stopArpa(projectId: string) {
    state.value = coreStopArpa(state.value, projectId)
  }

  /** 设置纪念碑类型 */
  function changeMonumentType(mType: MonumentType) {
    state.value = coreSetMonumentType(state.value, mType)
  }

  function getSpaceActionCost(actionId: string): Record<string, number> {
    return coreGetSpaceActionCost(state.value, actionId)
  }

  function canRunSpaceAction(actionId: string): boolean {
    return coreCanRunSpaceAction(state.value, actionId)
  }

  function runSpaceAction(actionId: string) {
    const result = coreRunSpaceAction(state.value, actionId)
    if (!result) {
      addMessage('太空任务条件未满足或资源不足。', 'warning', 'progress')
      return
    }

    state.value = result

    if (actionId === 'test_launch') {
      addMessage('🚀 试验发射成功，轨道工程正式进入建造阶段。', 'special', 'progress')
      return
    }

    if (actionId === 'moon_mission') {
      addMessage('🌕 月球任务完成，月面采矿窗口已建立。', 'special', 'progress')
      return
    }

    if (actionId === 'red_mission') {
      addMessage('🔴 火星任务完成，红色行星前线已纳入太空主线。', 'special', 'progress')
      return
    }

    const actionName = SPACE_ACTIONS.find((action) => action.id === actionId)?.name ?? '未知任务'
    addMessage(`🚀 太空任务 ${actionName} 已完成。`, 'special', 'progress')
  }

  function getSpaceBuildCost(structureId: string): Record<string, number> {
    return coreGetSpaceBuildCost(state.value, structureId)
  }

  function canBuildSpaceStructure(structureId: string): boolean {
    return coreCanBuildSpaceStructure(state.value, structureId)
  }

  function buildSpaceStructure(structureId: string) {
    const taucetiBefore = state.value.tech['tauceti'] ?? 0
    const result = coreBuildSpaceStructure(state.value, structureId)
    if (!result) {
      addMessage('太空建筑建造条件未满足或资源不足。', 'warning', 'progress')
      return
    }
    state.value = result
    const def = SPACE_STRUCTURES.find((d) => d.id === structureId)
    if (structureId === 'jump_gate' && taucetiBefore === 3 && (result.tech['tauceti'] ?? 0) === 4) {
      addMessage('两座空间跃迁之门已经连通，Tau Ceti 与母星现在可以共享资源。', 'special', 'progress')
    } else {
      addMessage(`🛰️ 建造完成：${def?.name ?? '未知建筑'}`, 'success', 'progress')
    }
  }

  function getInterstellarBuildCost(structureId: string): Record<string, number> {
    return coreGetInterstellarBuildCost(state.value, structureId)
  }

  function canBuildInterstellarStructure(structureId: string): boolean {
    return coreCanBuildInterstellarStructure(state.value, structureId)
  }

  function buildInterstellarStructure(structureId: string) {
    const result = coreBuildInterstellarStructure(state.value, structureId)
    if (!result) {
      addMessage('星际建筑建造条件未满足或资源不足。', 'warning', 'progress')
      return
    }
    state.value = result
    const def = INTERSTELLAR_STRUCTURES.find((d) => d.id === structureId)
    addMessage(`🌌 建造完成：${def?.name ?? '未知建筑'}`, 'success', 'progress')
  }

  function assignGrapheneFeedstock(resource: GrapheneFeedstockId) {
    const result = coreAssignGrapheneFeedstock(state.value, resource)
    if (result) state.value = result
  }

  function removeGrapheneFeedstock(resource: GrapheneFeedstockId) {
    const result = coreRemoveGrapheneFeedstock(state.value, resource)
    if (result) state.value = result
  }

  function buildSeasonalFirework() {
    const result = coreBuildSeasonalFirework(state.value)
    if (!result) return
    state.value = result
    addMessage('烟花厂已建成，可以开始节日表演。', 'special', 'progress')
  }

  function setSeasonalFireworkActive(active: boolean) {
    const result = coreSetSeasonalFireworkActive(state.value, active)
    if (result) state.value = result
  }

  function getGalaxyBuildCost(structureId: string): Record<string, number> {
    return coreGetGalaxyBuildCost(state.value, structureId)
  }

  function canBuildGalaxyStructure(structureId: string): boolean {
    return coreCanBuildGalaxyStructure(state.value, structureId)
  }

  function buildGalaxyStructure(structureId: string) {
    const result = coreBuildGalaxyStructure(state.value, structureId)
    if (!result) {
      addMessage('银河建筑建造条件未满足或资源不足。', 'warning', 'progress')
      return
    }
    state.value = result
    const def = GALAXY_STRUCTURES.find((d) => d.id === structureId)
    addMessage(`🌠 建造完成：${def?.name ?? '未知建筑'}`, 'success', 'progress')
  }

  return {
    state,
    messages,
    isPaused,
    isEvolving,
    population,
    year,
    day,
    season,
    morale,
    moraleCap,
    globalMultiplier,
    weatherLabel,
    weatherTooltip,
    tempLabel,
    moonLabel,
    init,
    togglePause,
    save,
    hardReset,
    getExportString,
    doImport,
    addMessage,
    clearMessages,
    lastSaveTime,
    isSettingsOpen,
    toggleSettings,
    canAfford,
    getBuildCost,
    build,
    setBanquetActive,
    isTechAvailable,
    canAffordTech,
    getTechCost,
    research,
    assignWorker,
    removeWorker,
    gatherRNA,
    formDNA,
    purchaseUpgrade,
    advanceStep,
    chooseRace,
    randomSentience,
    startCivilization,
    gather,
    // 进化查询（供 EvolutionPanel 使用）
    getAvailableUpgrades: () => getAvailableUpgrades(state.value),
    getAvailableSteps: () => getAvailableSteps(state.value),
    getAvailableRaces: () => getAvailableRaces(state.value),
    getSynthImitationTargets: () => getSynthImitationTargets(state.value),
    getRaceTraitLabels,
    getCurrentRaceTraitLabels,
    getCurrentRaceTraitDetails,
    getRaceTraitDetailsForDisplay,
    getRaceDisplayName,
    getRaceDisplayDesc,
    getRaceDisplayHome,
    getRaceAltLabel,
    getUpgradeCount: (id: string) => getUpgradeCount(state.value, id),
    getUpgradeCost: (id: string) => getUpgradeCost(state.value, id),
    PLANET_TRAITS,
    // 合成系统
    doCraft,
    assignCraftLine,
    removeCraftLine,
    buildSeasonalFirework,
    setSeasonalFireworkActive,
    assignFactoryLine,
    removeFactoryLine,
    assignGrapheneFeedstock,
    removeGrapheneFeedstock,
    assignMiningDroid,
    removeMiningDroid,
    // 熔炉系统
    assignSmelter,
    removeSmelter,
    // 贸易系统
    tradeBuy,
    tradeSell,
    updateTradeRoute,
    setMarketTradeQty,
    adjustMarketTradeQty,
    getBuyPrice,
    getSellPrice,
    getManualTradeLimit: () => getManualTradeLimit(state.value),
    getTradeRouteQtyLimit: () => getTradeRouteQtyLimit(state.value),
    // 政府系统
    changeGov,
    setTaxRate,
    getMaxTaxRate: () => getMaxTaxRate(state.value),
    GOVERNMENT_DEFS,
    // 队列系统
    isQueueUnlocked,
    queueMax,
    canEnqueueBuilding,
    enqueueBuilding,
    dequeueBuilding,
    toggleQueue,
    // 仓储系统
    doBuildCrate,
    doBuildContainer,
    doAssignCrate,
    doUnassignCrate,
    doAssignContainer,
    doUnassignContainer,
    STORABLE_RESOURCES,
    CRATE_VALUE,
    CONTAINER_VALUE,
    getCrateValue,
    getContainerValue,
    CRATE_COST_PLYWOOD,
    CONTAINER_COST_STEEL,
    // 军事系统
    setTactic,
    setRaid,
    doHireMerc,
    doWarCampaign,
    getMercCost,
    getArmyRating,
    getGarrisonSize,
    TACTIC_NAMES,
    // 间谍外科系统
    trainSpy,
    startEspionage,
    // ARPA 系统
    startArpa,
    stopArpa,
    changeMonumentType,
    getArpaProjectState: (id: string) => getArpaProjectState(state.value, id),
    getAvailableArpaProjects: () => getAvailableArpaProjects(state.value),
    getMonumentType: () => getMonumentType(state.value),
    arpaCost: (id: string) => arpaCost(state.value, id),
    isArpaAvailable: (id: string) => isArpaAvailable(state.value, id),
    ARPA_PROJECTS,
    MONUMENT_NAMES,
    // 太空动作
    SPACE_ACTIONS,
    getSpaceActionCost,
    canRunSpaceAction,
    runSpaceAction,
    // 太空建筑
    SPACE_STRUCTURES,
    INTERSTELLAR_STRUCTURES,
    GALAXY_STRUCTURES,
    getSpaceBuildCost,
    canBuildSpaceStructure,
    buildSpaceStructure,
    getInterstellarBuildCost,
    canBuildInterstellarStructure,
    buildInterstellarStructure,
    getGalaxyBuildCost,
    canBuildGalaxyStructure,
    buildGalaxyStructure,

    // Tau Ceti
    getTaucetiStructuresByRegion: (r: TaucetiRegion) => coreGetImplementedTaucetiStructuresForRegion(r),
    isTaucetiStructureVisible: (building: TaucetiStructureDefinition) => coreIsTaucetiStructureVisible(state.value, building),
    getTaucetiBuildCost: (id: string) => coreGetTaucetiBuildCost(state.value, id),
    canBuildTaucetiStructure: (id: string) => coreCanBuildTaucetiStructure(state.value, id),
    buildTaucetiStructure: (id: string) => {
      const taucetiBefore = state.value.tech['tauceti'] ?? 0
      const ok = coreBuildTaucetiStructure(state.value, id)
      const linked = ok && id === 'jump_gate' && taucetiBefore === 3 && (state.value.tech['tauceti'] ?? 0) === 4
      const successMessage = linked
        ? '两座空间跃迁之门已经连通，Tau Ceti 与母星现在可以共享资源。'
        : id === 'repository'
          ? 'Tau 储存库已建成，已发现资源的容量上限已扩展。'
          : 'Tau Ceti 建筑已建造'
      addMessage(
        ok ? successMessage : '资源不足或条件不满足',
        linked ? 'special' : ok ? 'info' : 'warning',
        'truepath',
      )
      return ok
    },
    isTaucetiMissionAvailable: (id: TaucetiMissionDefinition['id']) => coreIsTaucetiMissionAvailable(state.value, id),
    canRunTaucetiMission: (id: TaucetiMissionDefinition['id']) => coreCanRunTaucetiMission(state.value, id),
    runTaucetiMission: (id: TaucetiMissionDefinition['id']) => {
      const ok = coreRunTaucetiMission(state.value, id)
      const successMessage = id === 'excavate'
        ? '外星前哨已经发掘完毕，现在可以研究它的功能。'
        : 'Tau Ceti 任务已完成'
      addMessage(ok ? successMessage : '任务条件或资源不足', ok ? 'info' : 'warning', 'truepath')
      return ok
    },
    getCloneCitizenCost: () => coreGetCloneCitizenCost(state.value) ?? {},
    canCloneCitizen: () => coreCanCloneCitizen(state.value),
    cloneCitizen: () => {
      const ok = coreCloneCitizen(state.value)
      addMessage(ok ? '克隆完成，人口 +1' : '人口已满或资源不足', ok ? 'info' : 'warning', 'truepath')
      return ok
    },
    isWomlingRelationAvailable: () => coreIsWomlingRelationAvailable(state.value),
    getWomlingRelationCost: (relation: WomlingRelation) => coreGetWomlingRelationCost(state.value, relation),
    canChooseWomlingRelation: (relation: WomlingRelation) => coreCanChooseWomlingRelation(state.value, relation),
    chooseWomlingRelation: (relation: WomlingRelation) => {
      const ok = coreChooseWomlingRelation(state.value, relation)
      addMessage(ok ? '已确定 Womling 关系' : '关系条件或资源不足', ok ? 'info' : 'warning', 'womling')
      return ok
    },

    // ==================== Phase 3 新增 ====================

    // Portal 地狱门
    PORTAL_REGIONS,
    PORTAL_BUILDINGS,
    isPortalUnlocked: computed(() => (state.value.tech['portal'] ?? 0) >= 2),
    isRegionUnlocked: (r: PortalRegionId) => coreIsRegionUnlocked(state.value, r),
    getPortalBuildingsByRegion: (r: PortalRegionId) => coreGetPortalBuildingsByRegion(r),
    isPortalBuildingVisible: (building: PortalBuildingDef) => coreIsPortalBuildingVisible(state.value, building),
    getPortalBuildCost: (id: string) => coreGetPortalBuildCost(state.value, id),
    canBuildPortalStructure: (id: string) => coreCanBuildPortalStructure(state.value, id),
    buildPortalStructure: (id: string) => {
      const built = coreBuildPortalStructure(state.value, id)
      if (built) {
        addMessage(`建造完成：${PORTAL_BUILDINGS.find((b: PortalBuildingDef) => b.id === id)?.name ?? '未知建筑'}`, 'info', 'building')
      } else {
        addMessage('资源不足或条件不满足', 'warning', 'building')
      }
      return built
    },
    ascendSpire: () => {
      const ok = coreAscendSpire(state.value)
      addMessage(ok ? '尖塔登顶进度 +1' : '尖塔登顶失败：资源不足', ok ? 'special' : 'warning', 'portal')
      return ok
    },
    getFortressState: () => coreGetFortressState(state.value),
    setFortressGarrison: (amount: number) => coreSetFortressGarrison(state.value, amount),
    setFortressPatrols: (amount: number) => coreSetFortressPatrols(state.value, amount),
    setFortressPatrolSize: (amount: number) => coreSetFortressPatrolSize(state.value, amount),

    // Governor 总督
    GOVERNOR_BACKGROUNDS,
    GOVERNOR_TASKS,
    governor: computed(() => {
      const gov = state.value.race['governor'] as unknown
      return gov ?? null
    }),
    generateGovernorCandidates: (count: number = 10) => generateGovernorCandidates(state.value, count),
    appointGovernor: (candidate: GovernorCandidate) => {
      coreAppointGovernor(state.value, candidate)
      addMessage(`已任命总督：${candidate.t} ${candidate.n}`, 'special', 'governor')
    },
    fireGovernor: () => {
      coreFireGovernor(state.value)
      addMessage('已解雇总督。', 'info', 'governor')
    },
    setGovernorTask: (slot: 0 | 1 | 2 | 3 | 4, task: GovernorTaskId) => {
      coreSetGovernorTask(state.value, slot, task)
    },
    governorTaskSlotCount: () => getTaskSlotCount(state.value),
    governorActiveTrait: (trait: string, varIdx: number = 0) => govActive(state.value, trait, varIdx),

    // 魔法系统
    RITUAL_TYPES,
    ALCHEMY_RESOURCES,
    isMagicUniverse: computed(() => isMagicUniverse(state.value)),
    setupRituals: () => setupRituals(state.value),
    setRitualPower: (ritual: RitualType, power: number) => {
      const ok = coreSetRitualPower(state.value, ritual, power)
      if (!ok) addMessage('魔力不足以维持此仪式', 'warning', 'magic')
      return ok
    },
    cancelRituals: () => coreCancelRituals(state.value),
    setupAlchemy: () => setupAlchemy(state.value),
    setAlchemyTarget: (resource: string, amount: number) => {
      const ok = coreSetAlchemyTarget(state.value, resource as Parameters<typeof coreSetAlchemyTarget>[1], amount)
      if (!ok) addMessage('魔力或水晶不足', 'warning', 'magic')
      return ok
    },
    currentZodiac: computed<ZodiacSign>(() => getAstrologySign()),
    zodiacEffect: (sign?: ZodiacSign) => getAstrologyValue(state.value, sign),
    conjureFood: () => {
      const ok = coreConjureFood(state.value)
      if (ok) addMessage('召唤食物成功！', 'success', 'magic')
      else addMessage('魔力或水晶不足', 'warning', 'magic')
      return ok
    },
    buildShrine: () => {
      const ok = coreBuildShrine(state.value)
      if (ok) addMessage('神龛已建造！', 'success', 'magic')
      else addMessage('需要满月，且石头和水泥充足', 'warning', 'magic')
      return ok
    },

    // 成就系统
    ACHIEVEMENTS,
    FEATS,
    unlockAchievement: (id: string, small: boolean = false, rank?: number) =>
      unlockAchievement(state.value, id, small, rank),
    unlockFeat: (id: string, small: boolean = false, rank?: number) =>
      unlockFeat(state.value, id, small, rank),
    countAchievements: () => countAchievements(state.value),
    universeLevels: () => calcUniverseLevel(state.value),
    masteryMultiplier: () => calcMastery(state.value),
    checkAchievementHunterFeats: () => checkAchievementHunterFeats(state.value),

    // 种族系统
    RACES,
    GENUS_DEFS,
    getAvailableBasicRaces: () => coreGetAvailableBasicRaces(state.value),
    getRaceFullTraits,
    applyRaceTraits: (raceId: Parameters<typeof applyRaceTraits>[1]) => applyRaceTraits(state.value, raceId),

    // 转生
    triggerReset: (type: ResetType, options?: Parameters<typeof coreTriggerReset>[2]) => {
      const newState = coreTriggerReset(state.value, type, options)
      if (!newState) {
        addMessage('转生条件不满足', 'warning', 'prestige')
        return false
      }
      state.value = newState
      addMessage(`转生完成（${resetTypeLabel(type)}），新世代开始！`, 'special', 'prestige')
      return true
    },
    canReset: (type: ResetType) => coreCanReset(state.value, type),
    calcPrestigeGains: (type: ResetType) => coreCalcPrestigeGains(state.value, type),

    // Truepath
    TRUEPATH_REGIONS,
    TRUEPATH_BUILDINGS,
    isTruepathMode: computed(() => isTruepath(state.value)),
    isTruepathRegionUnlocked: (r: TruepathRegionId) => isTruepathRegionUnlocked(state.value, r),
    getTruepathBuildingsByRegion: (r: TruepathRegionId) => coreGetTruepathBuildingsByRegion(r),
    getGrapheneFactory: () => coreGetGrapheneFactory(state.value),
    getTruepathBuildCost: (id: string) => coreGetTruepathBuildCost(state.value, id),
    canBuildTruepath: (id: string) => coreCanBuildTruepath(state.value, id),
    buildTruepathStructure: (id: string) => {
      const ok = coreBuildTruepathStructure(state.value, id)
      addMessage(ok ? '真相之路建筑已建造' : '资源不足', ok ? 'info' : 'warning', 'truepath')
      return ok
    },
    getExplorerShips: () => coreGetExplorerShips(state.value),
    getExplorerCrewSize: () => coreGetExplorerCrewSize(state.value),
    getExplorerShipCost: () => coreGetExplorerShipCost(state.value),
    isTruepathShipyardPowered: () => coreIsTruepathShipyardPowered(state.value),
    canBuildExplorerShip: () => coreCanBuildExplorerShip(state.value),
    buildExplorerShip: (name?: string) => {
      const ship = coreBuildExplorerShip(state.value, name)
      addMessage(ship ? `探索舰 ${ship.name} 已建造。` : '探索舰建造条件未满足。', ship ? 'success' : 'warning', 'truepath')
      return ship
    },
    canDispatchExplorerToTau: (shipId: string) => coreCanDispatchExplorerToTau(state.value, shipId),
    dispatchExplorerToTau: (shipId: string) => {
      const ship = coreGetExplorerShips(state.value).find((candidate) => candidate.id === shipId)
      const ok = coreDispatchExplorerToTau(state.value, shipId)
      addMessage(ok ? `${ship?.name ?? '探索舰'} 已启程前往 Tau Ceti。` : '探索舰当前无法出发。', ok ? 'special' : 'warning', 'truepath')
      return ok
    },

    // Edenic
    EDENIC_REGIONS,
    EDENIC_BUILDINGS,
    isEdenicUnlocked: computed(() => isEdenicUnlocked(state.value)),
    isEdenicRegionUnlocked: (r: EdenicRegionId) => isEdenicRegionUnlocked(state.value, r),
    getEdenicBuildingsByRegion: (r: EdenicRegionId) => coreGetEdenicBuildingsByRegion(r),
    getEdenicBuildCost: (id: string) => coreGetEdenicBuildCost(state.value, id),
    canBuildEdenic: (id: string) => coreCanBuildEdenic(state.value, id),
    buildEdenicStructure: (id: string) => {
      const ok = coreBuildEdenicStructure(state.value, id)
      addMessage(ok ? '伊甸园建筑已建造' : '资源不足', ok ? 'info' : 'warning', 'edenic')
      return ok
    },

    // ==================== Phase 5 新增 ====================
    // Mech
    mechCost,
    mechRating,
    mechSize,
    getMechBayCapacity: () => getMechBayCapacity(state.value),
    startMechBuild: (def: Omit<MechDef, 'built'>) => {
      const ok = coreStartMechBuild(state.value, def)
      addMessage(ok ? `开始建造 ${def.size} 机甲` : '资源/容量不足或已有机甲在造', ok ? 'info' : 'warning', 'mech')
      return ok
    },
    totalMechRating: () => totalMechRating(state.value),
    getMechs: () => {
      const ms = (state.value.portal as Record<string, unknown>)['mechs'] as { mechs?: MechDef[]; building?: { def: MechDef; progress: number; total: number } } | undefined
      return ms ?? { mechs: [] as MechDef[] }
    },

    // Spire 战斗
    spireInfo: () => getCurrentSpireInfo(state.value),
    attemptSpireFloor: () => {
      const result = attemptSpireFloor(state.value)
      addMessage(result.message, result.success ? 'special' : 'warning', 'portal')
      return result
    },

    // Womling
    canUseWomling: () => canUseWomling(state.value) || canUseServants(state.value),
    getServants: () => getServantsState(state.value),

    // Tick 钩子（供 Phase 3 接入主循环）
    _fortressTick: (timeMul: number = 1) => fortressTick(state.value, timeMul),
    _magicTick: (timeMul: number = 1) => magicTick(state.value, timeMul),
    _edenicTick: (timeMul: number = 1) => edenicTick(state.value, timeMul),
    _runGovernorTasks: () => runGovernorTasks(state.value),
  }
})
