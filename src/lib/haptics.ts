/**
 * 触觉反馈（D28）：答题结果的短振动。UI 皮肤规范「触觉用于确认与重要动作，
 * 不滥用」——只在作答裁决时触发，切换/翻页不震。web 端 expo-haptics 无振动硬件，
 * 调用静默降级（guard 吞错）。
 */
import * as Haptics from 'expo-haptics';

/** 作答结果触觉：答对 Success 短震、答错 Error 双震；其余场景不调用 */
export async function tapResult(correct: boolean): Promise<void> {
  try {
    await Haptics.notificationAsync(
      correct
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Error,
    );
  } catch {
    // 平台不支持（web / 模拟器无 Taptic）→ 静默
  }
}
