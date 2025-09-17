// src/holiday-task/holiday-task.service.ts
import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import  axios from 'axios';
import { Holiday } from 'src/entities/holiday.entity';
import { RemindSetting } from 'src/entities/remind-setting.entity';
import { HolidayService } from 'src/holiday/holiday.service';
import { RemindLogService } from 'src/remind-log/remind-log.service';
import { RemindSettingService } from 'src/remind-setting/remind-setting.service';

@Injectable()
export class HolidayTaskService {
    constructor(private holidayService: HolidayService, private remindSettingService:RemindSettingService, private remindLogService: RemindLogService){
        console.log('🎉 HolidayTaskService 已实例化！');
    }
  // 示例节日数据（你可以从数据库、API 或 JSON 文件读取）
  private holidays:Holiday[] = []
  private remindSetting: RemindSetting[] = []

  在模块初始化时加载节日数据
  async onModuleInit() {
    this.holidays = await this.holidayService.findAll(); // ✅ 正确：等待 Promise
    this.remindSetting = await this.remindSettingService.findAll();
    console.log(`✅ 已加载 ${this.holidays.length} 个节日`);
  }

  // 每天早上 8:00 执行
  // Cron 表达式：分 时 日 月 周
  // '0 8 * * *' 表示每天 8:00
  @Cron('0 8 * * *')
// @Cron('*/10 * * * * *')
async checkUpcomingHolidays() {
  console.log('[定时任务] 正在检查未来3天内的节日...');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 过滤出未来 0~3 天的节日
  const upcoming = this.holidays.filter(holiday => {
    const holidayDate = new Date(holiday.date);
    holidayDate.setHours(0, 0, 0, 0);

    const diffTime = holidayDate.getTime() - today.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24); // 天数差

    return diffDays >= 0 && diffDays <= 3;
  });

  if (upcoming.length > 0) {
    // ✅ 将整个 upcoming 数组传过去，而不是拼接的字符串
    await this.sendWeChatAlert('🎉 节日提醒', upcoming);
  } else {
    console.log('未来3天内无节日，跳过发送');
  }
}

private async sendWeChatAlert(title: string, holidays: Holiday[]): Promise<void> {
  console.log(`发送提醒: ${title}, 节日数量: ${holidays.length}`);

  // ✅ 为每个节日生成富文本内容，然后合并
  const contents = holidays.map(holiday => this.buildRichContent(holiday));
  
  // 用分隔线隔开多个节日（可选）
  const fullContent = contents.join('\n\n---\n\n');
  // console.log('最终发送结果', fullContent)

  try {
    const response = await axios.post(this.remindSetting[0].hookUrl, {
      // const response = await axios.post('123', {
      text: title,
      desp: fullContent, // 多个节日的 Markdown 内容合并
    }, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    // ✅ 发送成功：记录日志
    await this.remindLogService.create({
      title,
      content: fullContent,
      remindTime: new Date(),
      receiveUserId: 0,
      remindStatus: 1, // 已发送
    });

    console.log('[Server酱发送成功]', response.data);
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    // ✅ 发送成功：记录日志
    await this.remindLogService.create({
      title,
      content: fullContent,
      remindTime: new Date(),
      receiveUserId: 0,
      remindStatus: 0, // 发送失败
    });

    console.error('[Server酱发送失败]', errorMessage);
  }
}

  private buildRichContent(holiday: Holiday): string {
    const today = new Date();
    const holidayDate = new Date(holiday.date);
    const diffTime = holidayDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // 向上取整
  
    // 从节日或提醒设置中获取 icon
    const icon = holiday.icon || '🎁';
  
    // 节日类型对应的 emoji
    const typeEmojis: Record<string, string> = {
      '传统节日': '🧨',
      '法定节假日': '🎉',
      '纪念日': '💖',
      '生日': '🎂',
      '自定义': '✨',
    };
    const typeIcon = typeEmojis[holiday.type] || '🎉';
  
    // 倒计时文案
    let countdownText = '';
    if (diffDays === 0) {
      countdownText = '就在**今天**！快去庆祝吧！ 🎈';
    } else if (diffDays === 1) {
      countdownText = '还有 **1 天**！赶紧准备！ ⏳';
    } else {
      countdownText = `还有 **${diffDays} 天**！`;
    }
  
    // 礼物建议（可根据节日类型动态生成）
    const giftSuggestions = this.getGiftSuggestions(holiday);
  
    // 温馨提醒
    const reminder = this.getReminder(holiday);
  
    // 构建 Markdown 内容
    return `
  ${icon} **${holiday.name}** 就要到了！
  
  📅 **节日类型**：${typeIcon} ${holiday.type}  
  📆 **具体日期**：${holiday.date}  
  ⏳ **倒计时**：${countdownText}
  
  💡 **温馨提醒**  
  ${reminder}
  
  🎁 **礼物建议**  
  ${giftSuggestions.map(item => `- ${item}`).join('\n')}
  
  ❤️ 祝你和 ${holiday.name} 度过一个难忘的时光！`.trim();
  }

  private getGiftSuggestions(holiday: Holiday): string[] {
    const lowerName = holiday.name.toLowerCase();
    const type = holiday.type;
  
    if (type === '生日' || lowerName.includes('生日')) {
      return [
        '🎂 定制蛋糕',
        '🎁 惊喜礼盒',
        '💌 手写贺卡',
        '🎟️ 策划一场短途旅行'
      ];
    }
  
    if (type === '传统节日' || ['春节', '中秋', '端午'].some(n => lowerName.includes(n))) {
      return [
        '🧧 红包或压岁钱',
        '🥮 月饼/粽子/年货礼盒',
        '🏮 手工灯笼或装饰品',
        '📸 家庭合影留念'
      ];
    }
  
    if (type === '纪念日') {
      return [
        '📸 制作回忆相册',
        '🎶 播放你们的情歌',
        '🕯️ 点蜡烛晚餐',
        '✉️ 重读第一封情书'
      ];
    }
  
    // 默认建议
    return [
      '🎁 一份小礼物',
      '💬 一句暖心祝福',
      '🎨 手工制作卡片',
      '🍽️ 一起吃顿好的'
    ];
  }

  private getReminder(holiday: Holiday): string {
    const lowerName = holiday.name.toLowerCase();
  
    if (lowerName.includes('生日')) {
      return `别忘了说一声：“生日快乐！” 🎂`;
    }
  
    if (holiday.type === '传统节日') {
      return `和家人团聚，感受节日氛围吧！ 🏮`;
    }
  
    if (holiday.type === '纪念日') {
      return `回忆你们的美好时光，制造新的回忆！ 💖`;
    }
  
    return `提前准备，别让节日悄悄溜走哦～ ✨`;
  }
}