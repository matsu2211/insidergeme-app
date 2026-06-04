import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Typography,
  Box,
  Paper,
  Divider,
  Grid,
  Card,
  CardContent,
  Stack,
  Avatar,
  Chip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

const Rules: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: '100%', maxWidth: '1200px', mx: 'auto' }}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: { xs: 3, md: 6 }, 
          borderRadius: 6, 
          bgcolor: 'white',
          border: '1px solid rgba(0,0,0,0.05)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.04)'
        }}
      >
        <Stack spacing={2} sx={{ mb: 8, textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              color: 'primary.main',
              letterSpacing: '-0.03em',
              fontSize: { xs: '2rem', md: '3rem' }
            }}
          >
            遊びかたガイド
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ 
              fontWeight: 500, 
              mx: 'auto',
              whiteSpace: { md: 'nowrap', xs: 'normal' }
            }}
          >
            インサイダーゲームは、お題を当てる「クイズ」と正体を探る「人狼」が融合した究極の心理戦です。
          </Typography>
        </Stack>

        <Grid container spacing={6}>
          {/* LEFT: Roles & Mechanics */}
          <Grid item xs={12} md={7}>
            <Stack spacing={6}>
              {/* 1. Roles Section */}
              <Box>
                <Typography variant="h5" sx={{ mb: 4, display: 'flex', alignItems: 'center', fontWeight: 800, gap: 1.5 }}>
                  <PersonIcon sx={{ fontSize: 32 }} color="primary" /> 役割
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { 
                      role: 'マスター', 
                      desc: 'お題を知っている進行役。質問に回答します。', 
                      icon: 'M', 
                      color: 'primary.main', 
                      bg: 'primary.light' 
                    },
                    { 
                      role: 'インサイダー', 
                      desc: <>お題を知っている正体不明の存在。<br />バレないようにお題へ誘導します。</>, 
                      icon: 'I', 
                      color: 'secondary.main', 
                      bg: 'secondary.light' 
                    },
                    { 
                      role: '市民', 
                      desc: <>お題を知らない多数派。<br />推理の鍵を握ります。</>, 
                      icon: 'C', 
                      color: '#2c3e50', 
                      bg: '#f8f9fa' 
                    },
                    { 
                      role: '観戦者', 
                      desc: '質問はできますが、投票には参加しません。', 
                      icon: <VisibilityIcon sx={{ fontSize: 20 }} />, 
                      color: '#95a5a6', 
                      bg: '#f8f9fa' 
                    },
                  ].map((item, i) => (
                    <Grid item xs={12} sm={6} key={i}>
                      <Card elevation={0} sx={{ height: '100%', borderRadius: 4, bgcolor: item.bg }}>
                        <CardContent sx={{ p: 3 }}>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
                            <Avatar sx={{ bgcolor: item.color, width: 36, height: 36, fontWeight: 900, fontSize: '1rem' }}>
                              {item.icon}
                            </Avatar>
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>{item.role}</Typography>
                          </Stack>
                          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, fontWeight: 600 }}>
                            {item.desc}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* 2. Mechanics: The Master's Rules */}
              <Box sx={{ p: 4, borderRadius: 5, border: '2px dashed', borderColor: 'primary.main', bgcolor: 'primary.light', opacity: 0.9 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 800, color: 'primary.main', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <HelpOutlineIcon /> マスターへの質問ルール
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
                  プレイヤーはマスターに自由に質問できますが、マスターは以下の**3種類**でしか答えられません：
                </Typography>
                <Stack direction="row" spacing={1} justifyContent="center">
                  {['はい', 'いいえ', '不明'].map((ans) => (
                    <Chip 
                      key={ans} 
                      label={ans} 
                      sx={{ 
                        px: 3, 
                        py: 2, 
                        fontWeight: 900, 
                        fontSize: '1rem', 
                        bgcolor: 'white', 
                        border: '2px solid', 
                        borderColor: 'primary.main',
                        color: 'primary.main'
                      }} 
                    />
                  ))}
                </Stack>
              </Box>

              {/* 3. Game Flow */}
              <Box>
                <Typography variant="h5" sx={{ mb: 4, display: 'flex', alignItems: 'center', fontWeight: 800, gap: 1.5 }}>
                  <ArrowForwardIosIcon sx={{ fontSize: 24 }} color="primary" /> ゲームの流れ
                </Typography>
                
                <Box sx={{ position: 'relative' }}>
                  {/* Progress Line - hidden on mobile, visible on desktop */}
                  <Box sx={{ 
                    display: { xs: 'none', md: 'block' },
                    position: 'absolute', 
                    top: '40px', 
                    left: '10%', 
                    right: '10%', 
                    height: '4px', 
                    bgcolor: 'primary.light',
                    zIndex: 0,
                    borderRadius: 2
                  }} />

                  <Grid container spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
                    {[
                      { title: <>質問をして<br />お題を当てる</>, body: '制限時間内にお題（正解のワード）を当てることを目指します。', icon: '1' },
                      { title: <>インサイダー<br />予想</>, body: 'お題的中後、「誰がインサイダーか」を議論します。', icon: '2' },
                      { title: <>インサイダー<br />投票</>, body: 'インサイダーだと思う人に一斉に投票します。', icon: '3' },
                    ].map((step, i) => (
                      <Grid item xs={12} md={4} key={i}>
                        <Paper
                          elevation={0}
                          sx={{
                            p: 3,
                            height: '100%',
                            borderRadius: 5,
                            bgcolor: 'white',
                            border: '1px solid',
                            borderColor: 'rgba(0,0,0,0.06)',
                            textAlign: 'center',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            '&:hover': {
                              transform: 'translateY(-4px)',
                              boxShadow: '0 12px 24px rgba(0,0,0,0.06)',
                              borderColor: 'primary.main'
                            }
                          }}
                        >
                          <Avatar 
                            sx={{ 
                              mx: 'auto',
                              mb: 2,
                              width: 48, 
                              height: 48, 
                              bgcolor: 'primary.main',
                              fontWeight: 900,
                              fontSize: '1.2rem',
                              border: '4px solid',
                              borderColor: 'primary.light',
                              boxShadow: '0 4px 10px rgba(25, 118, 210, 0.2)'
                            }}
                          >
                            {step.icon}
                          </Avatar>
                          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, color: 'text.primary', fontSize: '1.1rem' }}>
                            {step.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, lineHeight: 1.6 }}>
                            {step.body}
                          </Typography>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Box>
            </Stack>
          </Grid>

          {/* RIGHT: Victory Conditions */}
          <Grid item xs={12} md={5}>
            <Box sx={{ height: '100%', position: 'sticky', top: 24 }}>
              <Typography variant="h5" sx={{ mb: 4, display: 'flex', alignItems: 'center', fontWeight: 800, gap: 1.5 }}>
                <EmojiEventsIcon sx={{ fontSize: 32 }} color="warning" /> 勝利条件
              </Typography>
              
              <Stack spacing={3}>
                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 4, 
                    borderRadius: 5, 
                    bgcolor: 'primary.main', 
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(26, 35, 126, 0.2)'
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 900, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    市民チームの勝利
                  </Typography>
                  <Stack spacing={1.5}>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      <Chip label="条件1" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 800 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>時間内にお題を当てる</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      <Chip label="条件2" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 800 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>投票でインサイダーを当てる</Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Paper 
                  elevation={0} 
                  sx={{ 
                    p: 4, 
                    borderRadius: 5, 
                    bgcolor: 'secondary.main', 
                    color: 'white',
                    boxShadow: '0 10px 30px rgba(211, 47, 47, 0.2)'
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 900, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                    インサイダーの勝利
                  </Typography>
                  <Stack spacing={1.5}>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      <Chip label="条件1" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 800 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>時間内にお題が当たる</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 1.5 }}>
                      <Chip label="条件2" size="small" sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 800 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>投票で選ばれない（逃げ切る）</Typography>
                    </Box>
                  </Stack>
                </Paper>

                <Box sx={{ p: 3, borderRadius: 5, bgcolor: '#fff5f5', border: '1px solid #feb2b2' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: 'secondary.main', display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    ⚠️ 全員敗北（ゲームオーバー）
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'secondary.main', fontWeight: 600 }}>
                    制限時間内にお題を当てられなかった場合、市民もインサイダーも全員負けとなります。
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 10, textAlign: 'center' }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/')}
            sx={{ 
              px: 10, 
              py: 2, 
              borderRadius: 10, 
              fontSize: '1.2rem', 
              boxShadow: '0 10px 20px rgba(0,0,0,0.1)' 
            }}
          >
            ロビーに戻る
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Rules;
