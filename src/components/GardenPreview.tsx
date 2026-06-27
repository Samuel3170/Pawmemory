import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme/colors';
import { radius } from '../theme/spacing';
import {
  getGardenStage,
  getGardenTitle,
  getRemembranceTotal,
  getStageIndex,
  STAGE_LABELS,
  type GardenStage,
} from '../utils/gardenProgression';
import { loopDrift, loopFlicker, loopSway } from '../utils/animations';

type Props = {
  candleCount?: number;
  flowerCount?: number;
  memoryCount?: number;
  petName?: string;
  compact?: boolean;
  showSparkle?: boolean;
};

export default function GardenPreview({
  candleCount = 0,
  flowerCount = 0,
  memoryCount = 0,
  petName,
  compact = false,
  showSparkle = false,
}: Props) {
  const total = getRemembranceTotal(candleCount, flowerCount, memoryCount);
  const stage = getGardenStage(total);
  const stageIdx = getStageIndex(stage);

  const treeSway = useRef(new Animated.Value(0)).current;
  const cloudDrift = useRef(new Animated.Value(0)).current;
  const birdX = useRef(new Animated.Value(-30)).current;
  const candleGlow = useRef(new Animated.Value(0.8)).current;
  const sparkle = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sway = loopSway(treeSway, 2, 4000);
    const drift = loopDrift(cloudDrift, 0, 24, 18000);
    if (candleCount > 0) loopFlicker(candleGlow);

    const flyBird = () => {
      birdX.setValue(-30);
      Animated.timing(birdX, {
        toValue: 320,
        duration: 12000,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) setTimeout(flyBird, 4000 + Math.random() * 8000);
      });
    };
    flyBird();

    return () => {
      sway.stop();
      drift.stop();
    };
  }, [treeSway, cloudDrift, birdX, candleCount, candleGlow]);

  useEffect(() => {
    if (!showSparkle) return;
    sparkle.setValue(0);
    Animated.sequence([
      Animated.timing(sparkle, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(sparkle, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [showSparkle, sparkle]);

  const height = compact ? 180 : 240;

  return (
    <View style={[styles.wrapper, { height }]}>
      <Sky />
      <Clouds drift={cloudDrift} />
      <Grass stageIdx={stageIdx} />
      {stageIdx >= getStageIndex('pond') && <Pond />}
      {stageIdx >= getStageIndex('path') && <StonePath />}
      {stageIdx >= getStageIndex('tree') && <Tree sway={treeSway} stage={stage} />}
      {stageIdx >= getStageIndex('cherry') && <CherryBlossoms />}
      {stageIdx >= getStageIndex('flowers') && (
        <Flowers count={Math.min(flowerCount + 2, 8)} />
      )}
      {stageIdx >= getStageIndex('butterflies') && <Butterflies />}
      <StoneMemorial />
      {candleCount > 0 && <Candles count={Math.min(candleCount, 4)} glow={candleGlow} />}
      <Bird x={birdX} />

      {showSparkle ? (
        <Animated.View style={[styles.sparkle, { opacity: sparkle }]}>
          <Text style={styles.sparkleText}>✦</Text>
        </Animated.View>
      ) : null}

      <View style={styles.labelWrap}>
        <Text style={styles.gardenTitle}>{getGardenTitle(petName)}</Text>
        <Text style={styles.stageLabel}>{STAGE_LABELS[stage]}</Text>
      </View>
    </View>
  );
}

function Sky() {
  return (
    <View style={styles.sky}>
      <View style={styles.skyTop} />
      <View style={styles.skyBottom} />
    </View>
  );
}

function Clouds({ drift }: { drift: Animated.Value }) {
  return (
    <>
      <Animated.View style={[styles.cloud, styles.cloud1, { transform: [{ translateX: drift }] }]} />
      <Animated.View
        style={[styles.cloud, styles.cloud2, { transform: [{ translateX: Animated.multiply(drift, -0.6) }] }]}
      />
    </>
  );
}

function Grass({ stageIdx }: { stageIdx: number }) {
  const lush = stageIdx >= getStageIndex('tree');
  return (
    <View style={[styles.grass, lush && styles.grassLush]}>
      <View style={styles.grassBlade1} />
      <View style={styles.grassBlade2} />
      <View style={styles.grassBlade3} />
    </View>
  );
}

function Pond() {
  return (
    <View style={styles.pond}>
      <View style={styles.pondShimmer} />
    </View>
  );
}

function StonePath() {
  return (
    <View style={styles.path}>
      {[0, 1, 2, 3].map((i) => (
        <View key={i} style={[styles.pathStone, { left: 80 + i * 28 }]} />
      ))}
    </View>
  );
}

function Tree({ sway, stage }: { sway: Animated.Value; stage: GardenStage }) {
  const isCherry = stage === 'cherry' || stage === 'pond' || stage === 'sanctuary';
  return (
    <Animated.View style={[styles.treeWrap, { transform: [{ rotate: sway.interpolate({
      inputRange: [-3, 3],
      outputRange: ['-1.5deg', '1.5deg'],
    }) }] }]}>
      <View style={styles.trunk} />
      <View style={[styles.foliage, isCherry && styles.cherryFoliage]}>
        {isCherry ? (
          <>
            <View style={[styles.petal, { top: 8, left: 12 }]} />
            <View style={[styles.petal, { top: 18, right: 10 }]} />
            <View style={[styles.petal, { bottom: 10, left: 20 }]} />
          </>
        ) : null}
      </View>
    </Animated.View>
  );
}

function CherryBlossoms() {
  return (
    <>
      <View style={[styles.blossom, { top: 52, left: 48 }]} />
      <View style={[styles.blossom, { top: 64, left: 72 }]} />
      <View style={[styles.blossom, { top: 58, right: 60 }]} />
    </>
  );
}

function Flowers({ count }: { count: number }) {
  const positions = [
    { left: 24, bottom: 38 },
    { left: 52, bottom: 32 },
    { left: 200, bottom: 36 },
    { left: 230, bottom: 30 },
    { left: 260, bottom: 38 },
    { left: 140, bottom: 34 },
    { left: 170, bottom: 28 },
    { left: 110, bottom: 36 },
  ];

  return (
    <>
      {positions.slice(0, count).map((pos, i) => (
        <Flower key={i} style={pos} hue={i % 3} />
      ))}
    </>
  );
}

function Flower({ style, hue }: { style: { left: number; bottom: number }; hue: number }) {
  const sway = useRef(new Animated.Value(0)).current;
  const hues = [colors.rose, colors.gold, colors.sage];
  const petalColor = hues[hue];

  useEffect(() => {
    const anim = loopSway(sway, 2, 2500 + hue * 400);
    return () => anim.stop();
  }, [sway, hue]);

  return (
    <Animated.View
      style={[
        styles.flower,
        style,
        { transform: [{ rotate: sway.interpolate({ inputRange: [-2, 2], outputRange: ['-4deg', '4deg'] }) }] },
      ]}
    >
      <View style={[styles.flowerCenter, { backgroundColor: petalColor }]} />
      <View style={[styles.flowerPetal, styles.petalTop, { backgroundColor: petalColor }]} />
      <View style={[styles.flowerPetal, styles.petalLeft, { backgroundColor: petalColor }]} />
      <View style={[styles.flowerPetal, styles.petalRight, { backgroundColor: petalColor }]} />
    </Animated.View>
  );
}

function Butterflies() {
  const b1 = useRef(new Animated.Value(0)).current;
  const b2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const a1 = loopDrift(b1, 0, 18, 6000);
    const a2 = loopDrift(b2, 0, -14, 7500);
    return () => {
      a1.stop();
      a2.stop();
    };
  }, [b1, b2]);

  return (
    <>
      <Animated.View style={[styles.butterfly, { top: 70, left: 120, transform: [{ translateY: b1 }] }]}>
        <View style={styles.butterflyWingL} />
        <View style={styles.butterflyWingR} />
      </Animated.View>
      <Animated.View style={[styles.butterfly, { top: 90, right: 80, transform: [{ translateY: b2 }] }]}>
        <View style={[styles.butterflyWingL, { backgroundColor: colors.roseSoft }]} />
        <View style={[styles.butterflyWingR, { backgroundColor: colors.roseSoft }]} />
      </Animated.View>
    </>
  );
}

function StoneMemorial() {
  return (
    <View style={styles.memorial}>
      <View style={styles.memorialTop} />
      <View style={styles.memorialBase} />
    </View>
  );
}

function Candles({ count, glow }: { count: number; glow: Animated.Value }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={[styles.candleWrap, { left: 148 + i * 22 }]}>
          <Animated.View style={[styles.candleGlow, { opacity: glow }]} />
          <View style={styles.candleBody} />
          <View style={styles.candleFlame} />
        </View>
      ))}
    </>
  );
}

function Bird({ x }: { x: Animated.Value }) {
  return (
    <Animated.View style={[styles.bird, { transform: [{ translateX: x }] }]}>
      <Text style={styles.birdShape}>⌒</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    position: 'relative',
  },
  sky: {
    ...StyleSheet.absoluteFill,
  },
  skyTop: {
    flex: 1,
    backgroundColor: colors.skyTop,
  },
  skyBottom: {
    flex: 1,
    backgroundColor: colors.skyBottom,
  },
  cloud: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderRadius: 20,
  },
  cloud1: {
    width: 56,
    height: 18,
    top: 28,
    left: 40,
  },
  cloud2: {
    width: 44,
    height: 14,
    top: 48,
    right: 50,
  },
  grass: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 56,
    backgroundColor: colors.grass,
  },
  grassLush: {
    height: 64,
    backgroundColor: colors.grassDark,
  },
  grassBlade1: {
    position: 'absolute',
    bottom: 40,
    left: 30,
    width: 3,
    height: 14,
    backgroundColor: colors.grassDark,
    borderRadius: 2,
    transform: [{ rotate: '-12deg' }],
  },
  grassBlade2: {
    position: 'absolute',
    bottom: 38,
    right: 60,
    width: 3,
    height: 16,
    backgroundColor: colors.grassDark,
    borderRadius: 2,
    transform: [{ rotate: '8deg' }],
  },
  grassBlade3: {
    position: 'absolute',
    bottom: 42,
    left: '50%',
    width: 3,
    height: 12,
    backgroundColor: colors.grassDark,
    borderRadius: 2,
  },
  pond: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    width: 72,
    height: 32,
    borderRadius: 20,
    backgroundColor: colors.pond,
    opacity: 0.85,
  },
  pondShimmer: {
    position: 'absolute',
    top: 6,
    left: 10,
    width: 24,
    height: 6,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  path: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    height: 20,
  },
  pathStone: {
    position: 'absolute',
    bottom: 0,
    width: 22,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.stone,
    opacity: 0.8,
  },
  treeWrap: {
    position: 'absolute',
    left: 28,
    bottom: 44,
    alignItems: 'center',
  },
  trunk: {
    width: 10,
    height: 36,
    backgroundColor: '#8B7355',
    borderRadius: 3,
  },
  foliage: {
    position: 'absolute',
    top: -28,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.sageDark,
  },
  cherryFoliage: {
    backgroundColor: colors.roseSoft,
    borderWidth: 2,
    borderColor: colors.rose,
  },
  petal: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.rose,
    opacity: 0.7,
  },
  blossom: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.rose,
    opacity: 0.6,
  },
  flower: {
    position: 'absolute',
    width: 14,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flowerCenter: {
    width: 5,
    height: 5,
    borderRadius: 3,
    zIndex: 2,
  },
  flowerPetal: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.75,
  },
  petalTop: { top: 0 },
  petalLeft: { left: 0 },
  petalRight: { right: 0 },
  butterfly: {
    position: 'absolute',
    flexDirection: 'row',
    gap: 1,
  },
  butterflyWingL: {
    width: 8,
    height: 10,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 2,
    backgroundColor: colors.goldSoft,
    opacity: 0.85,
  },
  butterflyWingR: {
    width: 8,
    height: 10,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 2,
    backgroundColor: colors.goldSoft,
    opacity: 0.85,
  },
  memorial: {
    position: 'absolute',
    right: 36,
    bottom: 38,
    alignItems: 'center',
  },
  memorialTop: {
    width: 36,
    height: 28,
    backgroundColor: colors.stone,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  memorialBase: {
    width: 44,
    height: 8,
    backgroundColor: '#A69888',
    borderRadius: 2,
  },
  candleWrap: {
    position: 'absolute',
    bottom: 52,
    alignItems: 'center',
  },
  candleGlow: {
    position: 'absolute',
    top: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.gold,
  },
  candleBody: {
    width: 8,
    height: 16,
    backgroundColor: '#F5F0E8',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  candleFlame: {
    width: 6,
    height: 8,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: colors.gold,
    marginBottom: -2,
  },
  bird: {
    position: 'absolute',
    top: 36,
  },
  birdShape: {
    fontSize: 14,
    color: colors.textMuted,
    opacity: 0.5,
  },
  sparkle: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    marginLeft: -12,
  },
  sparkleText: {
    fontSize: 24,
    color: colors.gold,
  },
  labelWrap: {
    position: 'absolute',
    top: 12,
    left: 14,
    right: 14,
  },
  gardenTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    backgroundColor: 'rgba(255,255,255,0.82)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  stageLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 4,
    backgroundColor: 'rgba(255,255,255,0.72)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
});
